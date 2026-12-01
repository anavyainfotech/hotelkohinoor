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
    rooms = await Promise.all(
      rooms.map(async (room) => {
        const availableRooms = await db.getAvailableRoomCount(room.id, checkIn, checkOut);
        return { ...room, totalRooms: availableRooms };
      })
    );
  }

  return NextResponse.json({ rooms });
}
