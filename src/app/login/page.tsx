import type { Metadata } from "next";
import { Suspense } from "react";
import LoginPageClient from "./login-client";

export const metadata: Metadata = {
  title: "Guest Login & Register | Hotel Kohinoor Bhabua",
  description:
    "Log in or create a guest account at Hotel Kohinoor Bhabua to view, manage, or cancel your room reservations with registered mobile number.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <LoginPageClient />
    </Suspense>
  );
}
