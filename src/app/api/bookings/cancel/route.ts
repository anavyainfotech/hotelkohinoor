import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const bookingId =
    typeof body === "object" && body !== null && "bookingId" in body
      ? body.bookingId
      : undefined;
  if (typeof bookingId !== "string" || !bookingId.trim()) {
    return NextResponse.json({ error: "Booking reference is required" }, { status: 400 });
  }

  const userId = (session.user as { id?: string }).id;
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await db.cancelBooking(bookingId, userId);
    if (result === "deadline_passed") {
      return NextResponse.json(
        { error: "Online cancellation closes 24 hours before check-in. Please call the hotel for assistance." },
        { status: 409 }
      );
    }
    if (result === "not_cancellable") {
      return NextResponse.json({ error: "Booking not found or already cancelled" }, { status: 404 });
    }
    return NextResponse.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    console.error("Failed to cancel booking:", error);
    return NextResponse.json({ error: "Could not cancel booking. Please try again." }, { status: 500 });
  }
}
