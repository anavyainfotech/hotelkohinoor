import type { Metadata } from "next";
import { Suspense } from "react";
import LoginPageClient from "./login-client";

export const metadata: Metadata = {
  title: "Sign In | Hotel Kohinoor Bhabua",
  description:
    "Sign in to Hotel Kohinoor with your registered mobile number or email address to view and manage reservations.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <LoginPageClient />
    </Suspense>
  );
}
