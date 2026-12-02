import { NextResponse } from "next/server";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db, type BookingItem } from "@/lib/db";

const pageSize = 25;

function isBookingStatus(value: string): value is BookingItem["status"] | "ALL" {
  return value === "ALL" || value === "CONFIRMED" || value === "CANCELLED" || value === "COMPLETED";
}

export async function GET(request: Request) {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    return NextResponse.json(
      { error: authorization.error },
      { status: authorization.status }
    );
  }

  const params = new URL(request.url).searchParams;
  const status = params.get("status") ?? "ALL";
  if (!isBookingStatus(status)) {
    return NextResponse.json({ error: "Invalid booking status filter" }, { status: 400 });
  }

  const requestedPage = Number.parseInt(params.get("page") ?? "1", 10);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? Math.min(requestedPage, 1_000_000)
    : 1;
  const search = (params.get("search") ?? "").trim().slice(0, 100);

  try {
    const result = await db.getAdminBookings({
      search,
      status,
      limit: pageSize,
      offset: (page - 1) * pageSize,
    });
    return NextResponse.json({ ...result, page, pageSize });
  } catch (error) {
    console.error("Failed to load admin bookings:", error);
    return NextResponse.json({ error: "Could not load bookings." }, { status: 500 });
  }
}
