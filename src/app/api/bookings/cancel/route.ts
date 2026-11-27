import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { bookingId } = await req.json();
  const userId = (session.user as any).id;

  const success = await db.cancelBooking(bookingId, userId);
  if (!success) {
    return NextResponse.json({ error: "Booking not found or already cancelled" }, { status: 400 });
  }

  return NextResponse.json({ message: "Booking cancelled successfully" });
}
