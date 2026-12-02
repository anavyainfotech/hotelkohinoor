import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";

const updateInquirySchema = z.object({
  id: z.string().trim().min(1).max(128),
  status: z.enum(["NEW", "CONTACTED", "CLOSED"]),
});

export async function GET() {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    return NextResponse.json(
      { error: authorization.error },
      { status: authorization.status }
    );
  }

  try {
    return NextResponse.json({ inquiries: await db.getAdminInquiries() });
  } catch (error) {
    console.error("Failed to load contact inquiries:", error);
    return NextResponse.json({ error: "Could not load enquiries." }, { status: 500 });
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
  const parsed = updateInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enquiry update is invalid." }, { status: 400 });
  }

  try {
    const updated = await db.updateInquiryStatus(parsed.data.id, parsed.data.status);
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ message: "Enquiry status updated." });
  } catch (error) {
    console.error("Failed to update enquiry:", error);
    return NextResponse.json({ error: "Could not update enquiry status." }, { status: 500 });
  }
}
