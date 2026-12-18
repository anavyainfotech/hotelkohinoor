import { createHotelMailer } from "@/lib/smtp";
import type { BookingItem } from "@/lib/db";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export async function sendBookingConfirmation(booking: BookingItem) {
  const mailer = createHotelMailer();
  if (!mailer) {
    console.warn("Booking confirmation email skipped because SMTP configuration is missing or invalid.", {
      bookingNumber: booking.bookingNumber,
    });
    return;
  }

  const payment = booking.paymentMethod === "UPI"
    ? "UPI payment is pending verification by the hotel. If you have already paid, please wait for verification before attempting another payment."
    : "Payment is due at the hotel on arrival.";

  try {
    await mailer.transport.sendMail({
      from: mailer.from,
      to: { address: booking.guestEmail },
      subject: `Hotel Kohinoor booking confirmation ${booking.bookingNumber}`,
      text: [
        `Hello ${booking.guestName},`,
        "",
        "Your reservation at Hotel Kohinoor in Bhabua is confirmed.",
        "",
        `Booking reference: ${booking.bookingNumber}`,
        `Check-in: ${dateFormatter.format(new Date(booking.checkIn))}`,
        `Check-out: ${dateFormatter.format(new Date(booking.checkOut))}`,
        `Room type: ${booking.roomTitle}`,
        `Rooms: ${booking.roomsCount}`,
        `Nights: ${booking.nights}`,
        `Total including taxes: ${currencyFormatter.format(booking.grandTotal)}`,
        `Payment: ${payment}`,
        "",
        "View your reservation: https://kohinoorhotel.in/my-bookings",
        "Contact and directions: https://kohinoorhotel.in/contact",
        "",
        "Hotel Kohinoor, Bhabua",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Could not send booking confirmation email.", {
      bookingNumber: booking.bookingNumber,
      code: (error as { code?: string } | null)?.code,
    });
  }
}
