import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  email: z.string().email().optional().or(z.literal("")),
  password: z.string().min(12, "Password must be at least 12 characters"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = registerSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0]?.message || "Invalid inputs" },
        { status: 400 }
      );
    }

    const { name, phone, password } = result.data;
    const cleanPhone = phone.replace(/\D/g, "");
    const generatedEmail = result.data.email || `${cleanPhone}@kohinoorhotel.in`;

    // Check if user already exists with this phone or email
    const existingUser = await db.getUserByPhoneOrEmail(cleanPhone);
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this mobile number already exists. Please sign in." },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await db.createUser({
      name,
      email: generatedEmail,
      phone: cleanPhone,
      password: hashedPassword,
      role: "GUEST",
    });

    return NextResponse.json(
      {
        message: "Account created successfully",
        user: { id: newUser.id, name: newUser.name, phone: newUser.phone },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to create account" },
      { status: 500 }
    );
  }
}
