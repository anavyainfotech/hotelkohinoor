import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1).max(128),
    newPassword: z.string().min(16).max(128),
    confirmPassword: z.string().min(16).max(128),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    path: ["confirmPassword"],
    message: "New passwords do not match.",
  });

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

  const parsed = changePasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Check the password fields." },
      { status: 400 }
    );
  }

  try {
    const passwordHash = await db.getUserPasswordHashById(authorization.userId);
    if (!passwordHash) {
      return NextResponse.json({ error: "Admin account was not found." }, { status: 404 });
    }

    if (!(await bcrypt.compare(parsed.data.currentPassword, passwordHash))) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    }
    if (await bcrypt.compare(parsed.data.newPassword, passwordHash)) {
      return NextResponse.json(
        { error: "Choose a new password different from your current password." },
        { status: 400 }
      );
    }

    const newPasswordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await db.updateUserPassword(authorization.userId, newPasswordHash);
    return NextResponse.json({ message: "Admin password changed successfully." });
  } catch (error) {
    console.error("Failed to change admin password:", error);
    return NextResponse.json({ error: "Could not change the admin password." }, { status: 500 });
  }
}
