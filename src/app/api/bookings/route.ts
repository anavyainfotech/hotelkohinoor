import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db, BookingUnavailableError } from "@/lib/db";
import { z } from "zod";
import { calculateServerPrice, calculateStayNights, todayIst } from "@/lib/hotel";
import { getRoomBasePrice, isContactOnlyRoom } from "@/lib/room-pricing";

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

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized. Please log in." }, { status: 401 });
  }

  const userId = (session.user as any).id || undefined;
  const userPhone = (session.user as any).phone || undefined;
  const userEmail = session.user.email || undefined;

  // Fetch all bookings matching userId, userPhone, or userEmail from real Supabase DB
  const bookings = await db.getUserBookings(userId, userPhone, userEmail);
  return NextResponse.json({ bookings });
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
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

    if (data.idempotencyKey) {
      const existing = await db.getBookingByIdempotencyKey(data.idempotencyKey);
      if (existing) {
        return NextResponse.json(
          { message: "Booking already confirmed", booking: existing },
          { status: 200 }
        );
      }
    }

    const userId = (session.user as any).id;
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

    return NextResponse.json(
      {
        message: "Booking confirmed successfully",
        booking: newBooking,
      },
      { status: 201 }
    );
  } catch (err: any) {
    if (err instanceof BookingUnavailableError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    return NextResponse.json(
      { error: err.message || "Failed to create booking" },
      { status: 500 }
    );
  }
}
