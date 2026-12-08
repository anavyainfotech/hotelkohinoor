import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  alternates: { canonical: "/terms-and-conditions" },
  title: "Terms and Conditions | Hotel Kohinoor",
  description:
    "Terms and Conditions for stays, bookings, and services at Hotel Kohinoor (Kohinoor and Sons Pvt Ltd), Bhabua.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-2">
          Legal
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold mb-2">Terms &amp; Conditions</h1>
        <p className="text-xs text-neutral-500 mb-8">
          Last updated: November 2026 · Kohinoor and Sons Pvt Ltd
        </p>

        <div className="space-y-6 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              1. Reservations & Check-In
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Standard check-in time is 12:00 PM and check-out time is 11:00 AM.</li>
              <li>
                All guests must present a valid government-issued photo ID (Aadhaar, Passport,
                Driving License, or Voter ID) at the time of check-in.
              </li>
              <li>
                Room numbers selected online are preferences and remain subject to operational
                availability at check-in.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              2. Pricing & Taxes
            </h2>
            <p>
              All room tariffs are quoted in Indian Rupees (INR) and are subject to applicable GST
              and local taxes as per government regulations.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              3. Guest Conduct & Property Rules
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Smoking is strictly prohibited inside non-smoking rooms and indoor areas.</li>
              <li>Guests are responsible for any damage caused to hotel property during their stay.</li>
              <li>
                The management reserves the right to refuse accommodation or ask guests to vacate in
                case of misconduct or violation of hotel policies.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              4. Contact
            </h2>
            <p>
              For any queries regarding these terms, please write to{" "}
              <a
                href="mailto:kohinoorandsons@gmail.com"
                className="text-neutral-900 dark:text-neutral-100 underline font-medium"
              >
                kohinoorandsons@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
