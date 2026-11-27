import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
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
              Bookings cancelled at least <strong>24 hours prior</strong> to the scheduled check-in
              date (12:00 PM) are eligible for a 100% full refund with no cancellation fee.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              2. Late Cancellation &amp; No-Show
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Cancellations made within 24 hours of check-in will incur a charge equal to{" "}
                <strong>1 night&apos;s room tariff</strong>.
              </li>
              <li>
                In case of a no-show without prior notice, the first night&apos;s tariff will be
                charged and the remaining nights may be released.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              3. Refund Processing Time
            </h2>
            <p>
              Approved refunds are processed to the original payment method within{" "}
              <strong>5–7 business days</strong>. For Pay at Hotel bookings, no advance refund is
              required unless a deposit was collected.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              4. Need Help?
            </h2>
            <p>
              You can cancel eligible bookings directly from the <strong>My Bookings</strong> page
              or reach out to us at{" "}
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
