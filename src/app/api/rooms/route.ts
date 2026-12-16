import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isContactOnlyRoom } from "@/lib/room-pricing";

const headers = { "Cache-Control": "no-store" };

function isDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");

  if ((checkIn || checkOut) && (!checkIn || !checkOut || !isDate(checkIn) || !isDate(checkOut) || checkIn >= checkOut)) {
    return NextResponse.json({ error: "Enter valid check-in and check-out dates." }, { status: 400, headers });
  }

  try {
    const roomTypes = (await db.getRooms()).filter(
      (room) => room.id !== "room-driver-staff" && !isContactOnlyRoom(room.id),
    );

    if (!checkIn || !checkOut) return NextResponse.json({ rooms: roomTypes }, { headers });

    const availability = await db.getAvailableRoomCounts(roomTypes.map(({ id }) => id), checkIn, checkOut);
    return NextResponse.json({
      rooms: roomTypes.map((room) => ({ ...room, totalRooms: availability.get(room.id) ?? 0 })),
    }, { headers });
  } catch (error) {
    console.error("Could not load shared room availability:", error);
    return NextResponse.json({ error: "Could not load room availability." }, { status: 503, headers });
  }
}
