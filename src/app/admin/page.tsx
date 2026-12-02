import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { authorizeAdmin } from "@/lib/admin-auth";
import AdminBookingsClient from "./admin-bookings-client";

export const metadata: Metadata = {
  title: "Booking Admin | Hotel Kohinoor",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authorization = await authorizeAdmin();
  if (!authorization.authorized) {
    if (authorization.status === 401) {
      redirect("/login?callbackUrl=%2Fadmin");
    }
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 text-neutral-900">
        <section className="max-w-md rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm">
          <h1 className="text-xl font-semibold">Admin access required</h1>
          <p className="mt-2 text-sm text-neutral-600">
            This account does not have the ADMIN role. If you just set up admin access, sign out and sign in again to refresh your session.
          </p>
          <Link
            href="/login?callbackUrl=%2Fadmin"
            className="mt-5 inline-flex rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-700"
          >
            Sign in with admin account
          </Link>
          <p className="mt-4 text-xs text-neutral-500">
            Need to create the first admin? Follow the Admin bookings setup in README.
          </p>
        </section>
      </main>
    );
  }

  return <AdminBookingsClient />;
}
