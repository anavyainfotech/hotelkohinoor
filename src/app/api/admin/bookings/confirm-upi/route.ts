import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";

const confirmUpiSchema = z.object({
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

  const parsed = confirmUpiSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "A valid booking ID is required." }, { status: 400 });
  }

  try {
    const confirmed = await db.confirmUpiPaymentByAdmin(parsed.data.bookingId);
    if (!confirmed) {
      return NextResponse.json(
        { error: "This booking is not a pending UPI payment." },
        { status: 409 }
      );
    }

    return NextResponse.json({
      message: "UPI payment marked as paid. Confirm only after verifying receipt in the hotel account.",
    });
  } catch (error) {
    console.error("Admin UPI payment confirmation failed:", error);
    return NextResponse.json({ error: "Could not confirm this UPI payment." }, { status: 500 });
  }
}
