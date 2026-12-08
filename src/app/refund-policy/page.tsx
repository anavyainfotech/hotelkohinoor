import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  alternates: { canonical: "/refund-policy" },
  title: "Refund & Cancellation Policy | Hotel Kohinoor",
  description:
    "Cancellation and Refund Policy for room and banquet bookings at Hotel Kohinoor (Kohinoor and Sons Pvt Ltd), Bhabua.",
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-2">
          Legal
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold mb-2">
          Refund &amp; Cancellation Policy
        </h1>
        <p className="text-xs text-neutral-500 mb-8">
          Last updated: November 2026 · Kohinoor and Sons Pvt Ltd
        </p>

        <div className="space-y-6 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              1. Free Cancellation Window
            </h2>
            <p>
              Online cancellation is available until <strong>24 hours before</strong> the scheduled
              check-in time (12:00 PM). Eligible cancellations have no cancellation fee. If payment
              was collected, the hotel team handles the refund; the website does not process it
              automatically.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              2. Late Cancellation &amp; No-Show
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                For cancellation requests within 24 hours of check-in, contact the hotel directly.
                The policy charge is <strong>1 night&apos;s room tariff</strong>; the website cannot
                process late cancellations or apply this charge automatically.
              </li>
              <li>
                In case of a no-show without prior notice, the first night&apos;s tariff may be
                charged and the remaining nights may be released. Hotel staff handle these cases.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              3. Refund Processing Time
            </h2>
            <p>
              Refund eligibility and timing are confirmed by the hotel team when the request is
              reviewed. Refunds are handled manually to the original payment method. For Pay at
              Hotel bookings, no advance refund is required unless a deposit was collected.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              4. Need Help?
            </h2>
            <p>
              You can cancel eligible bookings from the <strong>My Bookings</strong> page. For
              requests inside the 24-hour window, call the front desk or email{" "}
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
