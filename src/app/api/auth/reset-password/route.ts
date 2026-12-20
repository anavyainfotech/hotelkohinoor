import { createHmac, randomBytes, randomInt, randomUUID } from "node:crypto";
import { after, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { createHotelMailer } from "@/lib/smtp";

const email = z.string().trim().toLowerCase().max(254).email();
const challenge = z.uuid();
const request = z.discriminatedUnion("action", [
  z.object({ action: z.literal("send"), email, challenge: challenge.optional() }),
  z.object({ action: z.literal("verify"), email, challenge, code: z.string().regex(/^\d{6}$/) }),
  z.object({
    action: z.literal("reset"),
    email,
    challenge,
    token: z.string().regex(/^[a-f0-9]{64}$/),
    password: z.string().min(12).refine((value) => Buffer.byteLength(value, "utf8") <= 72),
  }),
]);

export async function POST(req: Request) {
  const parsed = request.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Check your email, code, or password and try again." }, { status: 400 });
  }

  const secret = process.env.NEXTAUTH_SECRET;
  const unavailable = "Password reset is temporarily unavailable. Please try again later.";
  if (!secret) return NextResponse.json({ error: unavailable }, { status: 503 });

  const data = parsed.data;
  const digest = (purpose: "otp" | "token", id: string, value: string) =>
    createHmac("sha256", secret)
      .update(JSON.stringify(["guest-password-reset", purpose, data.email, id, value]))
      .digest("hex");

  try {
    if (data.action === "send") {
      const mailer = createHotelMailer();
      if (!mailer) return NextResponse.json({ error: unavailable }, { status: 503 });

      const id = data.challenge ?? randomUUID();
      const code = String(randomInt(1_000_000)).padStart(6, "0");
      const status = await db.issueGuestPasswordReset(data.email, id, digest("otp", id, code), Boolean(data.challenge));
      if (status === "unregistered") {
        return NextResponse.json({ error: "This email is not registered. Use your registered email or create an account." }, { status: 404 });
      }
      if (status === "stale") {
        return NextResponse.json({ error: "This reset request has changed. Request a new code." }, { status: 409 });
      }
      if (status === "limited") {
        return NextResponse.json({ error: "Please wait before requesting another code. You can request one per minute and up to five per hour." }, { status: 429 });
      }

      after(async () => {
        try {
          await mailer.transport.sendMail({
            from: mailer.from,
            to: { address: data.email },
            subject: "Reset your Hotel Kohinoor password",
            text: `Your Hotel Kohinoor password reset code is ${code}. It expires in 10 minutes. If you did not request this, you can ignore this email.`,
          });
        } catch (error) {
          console.error("Password reset email failed.", { code: (error as { code?: string } | null)?.code });
        }
      });
      return NextResponse.json({ challenge: id });
    }

    if (data.action === "verify") {
      const token = randomBytes(32).toString("hex");
      const verified = await db.verifyGuestPasswordReset(
        data.email, data.challenge, digest("otp", data.challenge, data.code), digest("token", data.challenge, token)
      );
      if (!verified) {
        return NextResponse.json({ error: "This code is invalid or expired. Check the code or request a new one." }, { status: 400 });
      }
      return NextResponse.json({ token });
    }

    const updated = await db.resetGuestPassword(
      data.email, data.challenge, digest("token", data.challenge, data.token), () => bcrypt.hash(data.password, 12)
    );
    if (!updated) {
      return NextResponse.json({ error: "Your reset session expired. Request a new code." }, { status: 410 });
    }
    return NextResponse.json({ message: "Password updated." });
  } catch (error) {
    console.error("Guest password reset failed.", { code: (error as { code?: string } | null)?.code });
    return NextResponse.json({ error: unavailable }, { status: 503 });
  }
}
