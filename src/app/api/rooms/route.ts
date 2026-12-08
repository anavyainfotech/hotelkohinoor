import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { normalizeRoom } from "@/lib/room-pricing";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  let rooms = (await db.getRooms())
    .filter((room) => !["room-driver-staff", "room-group-hall-room", "room-banquet-marriage-hall"].includes(room.id))
    .map(normalizeRoom);

  if (checkIn && checkOut) {
    const availability = await db.getAvailableRoomCounts(rooms.map(({ id }) => id), checkIn, checkOut);
    rooms = rooms.map((room) => ({ ...room, totalRooms: availability.get(room.id) ?? 0 }));
  }

  return NextResponse.json({ rooms });
}
