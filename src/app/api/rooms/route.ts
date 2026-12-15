import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { normalizeRoom } from "@/lib/room-pricing";
import { pmsGraphql } from "@/lib/pms-client";

const HIDDEN_ROOM_IDS = new Set([
  "room-driver-staff",
  "room-group-hall-room",
  "room-banquet-marriage-hall",
]);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");

  try {
    if (checkIn && checkOut) {
      const data = await pmsGraphql<{
        storefrontAvailability: Array<{
          id: string;
          name: string;
          baseRate: number;
          availableRooms: number;
          maxOccupancy: number;
        }>;
      }>(
        `query StorefrontAvailability($checkInDate: String!, $checkOutDate: String!) {
          storefrontAvailability(checkInDate: $checkInDate, checkOutDate: $checkOutDate) {
            id
            name
            baseRate
            availableRooms
            maxOccupancy
          }
        }`,
        { checkInDate: checkIn, checkOutDate: checkOut }
      );

      const pmsRooms = data.storefrontAvailability
        .filter((r) => !HIDDEN_ROOM_IDS.has(r.id))
        .map((r) =>
          normalizeRoom({
            id: r.id,
            title: r.name,
            price: r.baseRate,
            totalRooms: r.availableRooms,
            guests: `${r.maxOccupancy} Guests`,
            description: "",
            amenities: [],
          })
        );

      return NextResponse.json({ rooms: pmsRooms });
    }
  } catch (err) {
    console.warn("PMS availability fallback to local DB:", err);
  }

  let rooms = (await db.getRooms())
    .filter((room) => !HIDDEN_ROOM_IDS.has(room.id))
    .map(normalizeRoom);

  if (checkIn && checkOut) {
    const availability = await db.getAvailableRoomCounts(
      rooms.map(({ id }) => id),
      checkIn,
      checkOut
    );
    rooms = rooms.map((room) => ({
      ...room,
      totalRooms: availability.get(room.id) ?? 0,
    }));
  }

  return NextResponse.json({ rooms });
}
