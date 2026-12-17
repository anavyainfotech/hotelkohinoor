import { NextResponse } from "next/server";
import { authorizeAdmin } from "@/lib/admin-auth";

export async function POST() {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    return NextResponse.json({ error: authorization.error }, { status: authorization.status });
  }

  return NextResponse.json(
    { error: "Booking payments are managed in Kohinoor PMS. Open the booking bill to confirm a UPI payment." },
    { status: 410 },
  );
}
