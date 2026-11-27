import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  let rooms = await db.getRooms();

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
