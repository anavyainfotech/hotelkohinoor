import { NextResponse } from "next/server";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";

export async function GET() {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    return NextResponse.json(
      { error: authorization.error },
      { status: authorization.status }
    );
  }

  try {
    return NextResponse.json(await db.getAdminOverview());
  } catch (error) {
    console.error("Failed to load admin overview:", error);
    return NextResponse.json({ error: "Could not load the dashboard overview." }, { status: 500 });
  }
}
