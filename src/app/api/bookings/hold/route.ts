import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { db, BookingUnavailableError } from "@/lib/db";
import { calculateStayNights, todayIst } from "@/lib/hotel";

const holdSchema = z.object({
  roomId: z.string().min(1),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  roomsCount: z.number().int().min(1).max(20),
  idempotencyKey: z.string().min(8).max(128),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = holdSchema.safeParse(await req.json());
  if (!result.success) {
    return NextResponse.json(
      { error: result.error.issues[0]?.message || "Invalid hold request" },
      { status: 400 }
    );
  }

  const data = result.data;
  if (data.checkIn < todayIst() || calculateStayNights(data.checkIn, data.checkOut) < 1) {
    return NextResponse.json({ error: "Invalid stay dates" }, { status: 400 });
  }

  try {
    const hold = await db.createRoomHold(
      data.roomId,
      data.checkIn,
      data.checkOut,
      data.roomsCount,
      data.idempotencyKey
    );
    if (!hold) {
      return NextResponse.json({ error: "Selected room not found" }, { status: 404 });
    }
    return NextResponse.json({ holdExpiresAt: hold.expiresAt, holdId: hold.holdId });
  } catch (error) {
    if (error instanceof BookingUnavailableError) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    return NextResponse.json({ error: "Could not create room hold" }, { status: 500 });
  }
}
