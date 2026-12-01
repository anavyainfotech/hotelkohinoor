import { calculateRoomPrice } from "@/lib/room-pricing";

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

export function todayIst(): string {
  const now = new Date();
  const ist = new Date(now.getTime() + IST_OFFSET_MS);
  return ist.toISOString().slice(0, 10);
}

export function parseIstDate(date: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("Invalid hotel date");
  }
  return new Date(`${date}T00:00:00.000+05:30`);
}

export function calculateStayNights(checkIn: string, checkOut: string): number {
  const start = parseIstDate(checkIn);
  const end = parseIstDate(checkOut);
  const nights = Math.round((end.getTime() - start.getTime()) / 86400000);
  return nights > 0 ? nights : 0;
}

export function calculateServerPrice(
  roomId: string,
  roomPrice: number,
  nights: number,
  roomsCount: number,
  guestCount: number
) {
  return calculateRoomPrice(roomId, roomPrice, nights, roomsCount, guestCount);
}
