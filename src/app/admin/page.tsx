import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { authorizeAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";
import AdminBookingsClient from "./admin-bookings-client";
import { AdminOverview, AdminPanelSkeleton } from "./admin-control-panels";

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

  return (
    <AdminBookingsClient
      initialDashboard={
        <Suspense fallback={<AdminPanelSkeleton section="overview" />}>
          <InitialDashboard />
        </Suspense>
      }
    />
  );
}

async function InitialDashboard() {
  let overview: Awaited<ReturnType<typeof db.getAdminOverview>>;
  try {
    overview = await db.getAdminOverview();
  } catch (error) {
    console.error("Failed to load initial admin overview:", error);
    return <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">Could not load the dashboard. Reload the page to retry.</p>;
  }
  return <AdminOverview overview={overview} />;
}
