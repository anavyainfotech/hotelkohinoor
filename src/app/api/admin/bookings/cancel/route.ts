import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";

const cancelSchema = z.object({
  bookingId: z.string().trim().min(1).max(128),
});

export async function POST(request: Request) {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    return NextResponse.json(
      { error: authorization.error },
      { status: authorization.status }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  const parsed = cancelSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "A valid booking ID is required." }, { status: 400 });
  }

  try {
    const cancelled = await db.cancelBookingByAdmin(parsed.data.bookingId);
    if (!cancelled) {
      return NextResponse.json(
        { error: "Booking not found or it is no longer active." },
        { status: 404 }
      );
    }
    return NextResponse.json({
      message: "Booking cancelled. Handle any eligible refund separately.",
    });
  } catch (error) {
    console.error("Admin cancellation failed:", error);
    return NextResponse.json({ error: "Could not cancel this booking." }, { status: 500 });
  }
}
