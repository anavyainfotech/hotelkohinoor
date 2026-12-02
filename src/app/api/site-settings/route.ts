import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  await headers();
  try {
    return NextResponse.json(await db.getHotelSettings(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Failed to load public hotel settings:", error);
    return NextResponse.json({ error: "Could not load hotel settings." }, { status: 500 });
  }
}
