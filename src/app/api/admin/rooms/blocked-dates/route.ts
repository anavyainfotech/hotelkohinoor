import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";

const dateOnly = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const createBlockSchema = z.object({
  roomId: z.string().trim().min(1).max(128),
  startDate: dateOnly,
  endDate: dateOnly,
  reason: z.string().trim().max(200).nullable().optional(),
}).refine((value) => value.startDate < value.endDate, {
  message: "End date must be after start date.",
});
const deleteBlockSchema = z.object({
  id: z.string().trim().min(1).max(128),
});

function isRealDate(value: string) {
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function GET() {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    return NextResponse.json(
      { error: authorization.error },
      { status: authorization.status }
    );
  }

  try {
    return NextResponse.json({ blockedDates: await db.getAdminBlockedDates() });
  } catch (error) {
    console.error("Failed to load blocked dates:", error);
    return NextResponse.json({ error: "Could not load blocked dates." }, { status: 500 });
  }
}

export async function POST(request: Request) {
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

  const parsed = createBlockSchema.safeParse(body);
  if (!parsed.success || !isRealDate(parsed.data?.startDate ?? "") || !isRealDate(parsed.data?.endDate ?? "")) {
    return NextResponse.json({ error: "Enter a valid date range with the end date after the start date." }, { status: 400 });
  }

  try {
    const blockedDate = await db.createBlockedDate({
      ...parsed.data,
      reason: parsed.data.reason || null,
    });
    if (!blockedDate) {
      return NextResponse.json({ error: "Room not found." }, { status: 404 });
    }
    return NextResponse.json({ blockedDate }, { status: 201 });
  } catch (error) {
    console.error("Failed to block room dates:", error);
    return NextResponse.json({ error: "Could not block these dates." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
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
  const parsed = deleteBlockSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "A valid blocked-date ID is required." }, { status: 400 });
  }

  try {
    const deleted = await db.deleteBlockedDate(parsed.data.id);
    if (!deleted) {
      return NextResponse.json({ error: "Blocked dates not found." }, { status: 404 });
    }
    return NextResponse.json({ message: "Room dates are available again." });
  } catch (error) {
    console.error("Failed to remove blocked dates:", error);
    return NextResponse.json({ error: "Could not remove blocked dates." }, { status: 500 });
  }
}
