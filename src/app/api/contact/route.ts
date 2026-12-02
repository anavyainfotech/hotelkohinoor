import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(8).max(24),
  email: z.union([z.string().trim().email().max(254), z.literal("")]).optional(),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(5).max(3000),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check your enquiry details and try again." }, { status: 400 });
  }

  try {
    await db.createContactInquiry({
      ...parsed.data,
      email: parsed.data.email || null,
    });
    return NextResponse.json({ message: "Your enquiry was recorded." }, { status: 201 });
  } catch (error) {
    console.error("Failed to save contact enquiry:", error);
    return NextResponse.json({ error: "Could not save your enquiry. Please try again." }, { status: 500 });
  }
}
