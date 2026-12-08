import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";
import { getPhysicalRoomNumbers } from "@/lib/room-inventory";

const updateRoomSchema = z.object({
  roomId: z.string().trim().min(1).max(128),
  price: z.number().int().min(0).max(10_000_000),
  totalRooms: z.number().int().min(0).max(1000),
  isListed: z.boolean(),
});

export async function GET(request: Request) {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    return NextResponse.json(
      { error: authorization.error },
      { status: authorization.status }
    );
  }

  try {
    const includeBlockedDates = new URL(request.url).searchParams.get("include") === "blocked-dates";
    const data = includeBlockedDates
      ? await db.getAdminRoomAvailability()
      : { rooms: await db.getAdminRooms() };
    return NextResponse.json(data, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("Failed to load admin rooms:", error);
    return NextResponse.json({ error: "Could not load rooms." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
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

  const parsed = updateRoomSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Room values are invalid." }, { status: 400 });
  }

  try {
    const room = (await db.getAdminRooms()).find((item) => item.id === parsed.data.roomId);
    if (!room) {
      return NextResponse.json({ error: "Room not found." }, { status: 404 });
    }

    const physicalCapacity = getPhysicalRoomNumbers(room.id).length;
    if (physicalCapacity > 0 && parsed.data.totalRooms > physicalCapacity) {
      return NextResponse.json(
        { error: `Room inventory cannot exceed its ${physicalCapacity} physical room(s).` },
        { status: 400 }
      );
    }

    const updated = await db.updateAdminRoom(parsed.data.roomId, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Room not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Room settings saved." });
  } catch (error) {
    console.error("Failed to update admin room:", error);
    return NextResponse.json({ error: "Could not save room settings." }, { status: 500 });
  }
}
