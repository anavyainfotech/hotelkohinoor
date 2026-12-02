import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";

const hotelSettingsSchema = z.object({
  email: z.string().trim().email().max(254),
  mobile: z.string().trim().min(8).max(24),
  landline: z.string().trim().min(5).max(24),
  whatsappNumber: z.string().trim().regex(/^\d{10,15}$/),
  address: z.string().trim().min(10).max(300),
  upiId: z.string().trim().regex(/^[\w.-]{2,256}@[A-Za-z0-9.-]{2,64}$/),
});

export async function GET() {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    return NextResponse.json(
      { error: authorization.error },
      { status: authorization.status }
    );
  }

  try {
    return NextResponse.json({ settings: await db.getHotelSettings() });
  } catch (error) {
    console.error("Failed to load hotel settings:", error);
    return NextResponse.json({ error: "Could not load hotel settings." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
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
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const parsed = hotelSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the email, phone, WhatsApp, address and UPI ID." }, { status: 400 });
  }

  try {
    await db.updateHotelSettings(parsed.data);
    return NextResponse.json({ settings: parsed.data, message: "Hotel settings saved." });
  } catch (error) {
    console.error("Failed to save hotel settings:", error);
    return NextResponse.json({ error: "Could not save hotel settings." }, { status: 500 });
  }
}
