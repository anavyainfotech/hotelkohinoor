import { after, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db, BookingUnavailableError } from "@/lib/db";
import { z } from "zod";
import { calculateServerPrice, calculateStayNights, todayIst } from "@/lib/hotel";
import { getRoomBasePrice, isContactOnlyRoom } from "@/lib/room-pricing";
import { sendBookingConfirmation } from "@/lib/booking-email";
import { pmsGraphql } from "@/lib/pms-client";

const bookingSchema = z.object({
  roomId: z.string().min(1, "Room is required"),
  checkIn: z.string().min(1, "Check-in date is required"),
  checkOut: z.string().min(1, "Check-out date is required"),
  nights: z.number().min(1),
  roomsCount: z.number().min(1).default(1),
  adults: z.number().int().min(1).max(20).default(1),
  children: z.number().int().min(0).max(20).default(0),
  guestName: z.string().min(2, "Name is required"),
  guestPhone: z.string().min(10, "Valid 10-digit phone number is required"),
  guestEmail: z.string().email("Valid email is required"),
  specialRequest: z.string().optional(),
  paymentMethod: z.enum(["AT_HOTEL", "UPI"]).default("AT_HOTEL"),
  idempotencyKey: z.string().min(8).max(128),
});

const privateHeaders = { "Cache-Control": "private, no-store", Vary: "Cookie" };

export async function GET() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: unknown } | undefined)?.id;
  if (typeof userId !== "string" || !userId.trim()) {
    return NextResponse.json(
      { error: "Unauthorized. Please log in." },
      { status: 401, headers: privateHeaders }
    );
  }

  const bookings = await db.getUserBookings(userId);
  return NextResponse.json({ bookings }, { headers: privateHeaders });
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as { id?: unknown } | undefined)?.id;
    if (!session?.user || typeof userId !== "string" || !userId.trim()) {
      return NextResponse.json(
        { error: "Please sign in before making a booking" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const result = bookingSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0]?.message || "Invalid input data" },
        { status: 400 }
      );
    }

    const data = result.data;
    const today = todayIst();
    if (data.checkIn < today) {
      return NextResponse.json(
        { error: "Check-in date must be today or a future date" },
        { status: 400 }
      );
    }
    const calculatedNights = calculateStayNights(data.checkIn, data.checkOut);
    if (calculatedNights < 1) {
      return NextResponse.json(
        { error: "Check-out must be after check-in" },
        { status: 400 }
      );
    }
    if (calculatedNights !== data.nights) {
      return NextResponse.json(
        { error: "Stay duration does not match the selected dates" },
        { status: 400 }
      );
    }

    const room = await db.getRoomById(data.roomId);
    if (!room) {
      return NextResponse.json({ error: "Selected room not found" }, { status: 404 });
    }
    if (isContactOnlyRoom(room.id) || room.slug.includes("banquet") || room.slug.includes("marriage") || room.type.includes("Event")) {
      return NextResponse.json(
        { error: "Event hall bookings require a separate event enquiry" },
        { status: 400 }
      );
    }

    const guestCapacity = room.guests.match(/(\d+)(?:-(\d+))?\s*Guests?/i);
    const maxGuestsPerRoom = guestCapacity
      ? Number(guestCapacity[2] || guestCapacity[1])
      : 1;
    const totalGuests = data.adults + data.children;
    const maxAllowedGuests = maxGuestsPerRoom * data.roomsCount;

    if (totalGuests > maxAllowedGuests) {
      return NextResponse.json(
        {
          error: `This booking allows up to ${maxAllowedGuests} guest(s) for ${data.roomsCount} room(s). Please add more rooms or choose a suitable category.`,
        },
        { status: 400 }
      );
    }

    const existing = await db.getBookingByIdempotencyKey(data.idempotencyKey, userId);
    if (existing) {
      return NextResponse.json(
        { message: "Booking already confirmed", booking: existing },
        { headers: privateHeaders }
      );
    }

    const userEmail = session.user.email || data.guestEmail;

    const roomPrice = getRoomBasePrice(room.id, room.price);
    const pricing = calculateServerPrice(
      room.id,
      roomPrice,
      data.nights,
      data.roomsCount,
      totalGuests
    );

    const newBooking = await db.createBooking({
      userId,
      userEmail,
      roomId: room.id,
      roomTitle: room.title,
      roomImage: room.image,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      nights: data.nights,
      roomsCount: data.roomsCount,
      adults: data.adults,
      children: data.children,
      roomPrice: pricing.roomPrice,
      totalAmount: pricing.roomTotal + pricing.additionalGuestTotal,
      taxes: pricing.taxes,
      grandTotal: pricing.grandTotal,
      status: "CONFIRMED",
      paymentMethod: data.paymentMethod,
      paymentStatus: "PENDING",
      guestName: data.guestName,
      guestPhone: data.guestPhone,
      guestEmail: data.guestEmail,
      specialRequest: data.specialRequest,
      idempotencyKey: data.idempotencyKey,
    });

    after(async () => {
      await sendBookingConfirmation(newBooking);
      try {
        await pmsGraphql(
          `mutation CreateStorefrontBooking($input: StorefrontBookingInput!) {
            createStorefrontBooking(input: $input) {
              id
              confirmationCode
            }
          }`,
          {
            input: {
              roomTypeId: room.id,
              ratePlanId: `kohinoor-rate-${room.id}`,
              checkInDate: data.checkIn,
              checkOutDate: data.checkOut,
              numberOfAdults: data.adults,
              numberOfChildren: data.children,
              guestName: data.guestName,
              guestEmail: data.guestEmail,
              guestPhone: data.guestPhone,
              specialRequests: data.specialRequest || undefined,
            },
          }
        );
      } catch (pmsErr) {
        console.warn("PMS booking sync failed:", pmsErr);
      }
    });

    return NextResponse.json(
      {
        message: "Booking confirmed successfully",
        booking: newBooking,
      },
      { status: 201, headers: privateHeaders }
    );
  } catch (err) {
    if (err instanceof BookingUnavailableError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}
