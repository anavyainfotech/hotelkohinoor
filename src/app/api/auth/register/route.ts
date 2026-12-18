import { createHmac, randomInt, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { createHotelMailer } from "@/lib/smtp";

const email = z.string().trim().toLowerCase().max(254).email();
const registration = z.discriminatedUnion("action", [
  z.object({ action: z.literal("send"), email }),
  z.object({
    action: z.literal("verify"),
    email,
    challenge: z.uuid(),
    code: z.string().regex(/^\d{6}$/),
    name: z.string().trim().min(2).max(100),
    password: z.string().min(12).refine((password) => Buffer.byteLength(password, "utf8") <= 72, "Password is too long"),
  }),
]);

export async function POST(req: Request) {
  const result = registration.safeParse(await req.json().catch(() => null));
  if (!result.success) {
    return NextResponse.json({ error: "Check your account details and verification code." }, { status: 400 });
  }

  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Email verification is temporarily unavailable." }, { status: 503 });
  }

  const data = result.data;
  const digest = (challenge: string, code: string) =>
    createHmac("sha256", secret).update(JSON.stringify([data.email, challenge, code])).digest("hex");

  try {
    if (data.action === "send") {
      const mailer = createHotelMailer();
      if (!mailer) {
        return NextResponse.json({ error: "Email delivery is temporarily unavailable. Please try again later." }, { status: 503 });
      }

      const challenge = randomUUID();
      if (await db.getUserByEmail(data.email)) {
        return NextResponse.json({ error: "An account already exists for this email. Please sign in." }, { status: 409 });
      }

      const code = String(randomInt(1_000_000)).padStart(6, "0");
      if (!await db.issueGuestSignupCode(data.email, challenge, digest(challenge, code))) {
        return NextResponse.json({ error: "Please wait before requesting another code. You can request up to five codes per hour." }, { status: 429 });
      }

      await mailer.transport.sendMail({
        from: mailer.from,
        to: { address: data.email },
        subject: "Your Hotel Kohinoor verification code",
        text: `Your Hotel Kohinoor verification code is ${code}. It expires in 10 minutes. If you already have an account, sign in using your password.`,
      });
      return NextResponse.json({ challenge });
    }

    const created = await db.verifyGuestSignup({
      email: data.email,
      challenge: data.challenge,
      digest: digest(data.challenge, data.code),
      name: data.name,
    }, () => bcrypt.hash(data.password, 12));
    if (!created) {
      return NextResponse.json({ error: "This code is invalid or expired. Check the code, request a new one, or sign in if you already have an account." }, { status: 400 });
    }
    return NextResponse.json({ message: "Email verified and account created." }, { status: 201 });
  } catch (error) {
    console.error("Guest registration failed.", { code: (error as { code?: string } | null)?.code });
    return NextResponse.json({ error: "Could not complete registration. Please try again." }, { status: 503 });
  }
}
