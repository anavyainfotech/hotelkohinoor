import { DEFAULT_HOTEL_SETTINGS } from "@/lib/hotel-settings";

export const HOTEL_UPI_ID = DEFAULT_HOTEL_SETTINGS.upiId;

export function createUpiPaymentUri(
  amount: number,
  bookingNumber: string,
  upiId = HOTEL_UPI_ID
) {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("UPI payment amount must be greater than zero");
  }
  if (!bookingNumber.trim()) {
    throw new Error("Booking reference is required for UPI payment");
  }

  const params = new URLSearchParams({
    pa: upiId,
    pn: "Hotel Kohinoor",
    am: amount.toFixed(2),
    cu: "INR",
    tn: `Hotel booking ${bookingNumber}`,
  });

  return `upi://pay?${params.toString()}`;
}
