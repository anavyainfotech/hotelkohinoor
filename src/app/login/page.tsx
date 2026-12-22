import type { Metadata } from "next";
import LoginPageClient from "./login-client";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "Sign In | Hotel Kohinoor Bhabua",
  description:
    "Sign in to Hotel Kohinoor with your registered mobile number or email address to view and manage reservations.",
};

export default function LoginPage() {
  return <LoginPageClient />;
}
