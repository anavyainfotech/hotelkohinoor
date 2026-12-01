import type { Metadata } from "next";
import { Suspense } from "react";
import LoginPageClient from "./login-client";

export const metadata: Metadata = {
  title: "Guest Login | Hotel Kohinoor Bhabua",
  description:
    "Log in to Hotel Kohinoor to view or manage your room reservations using your registered mobile number.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <LoginPageClient />
    </Suspense>
  );
}
