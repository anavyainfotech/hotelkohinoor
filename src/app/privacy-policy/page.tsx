import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy | Hotel Kohinoor",
  description:
    "Privacy Policy for Hotel Kohinoor (Kohinoor and Sons Pvt Ltd), Bhabua. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-2">
          Legal
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold mb-2">Privacy Policy</h1>
        <p className="text-xs text-neutral-500 mb-8">
          Last updated: November 2026 · Kohinoor and Sons Pvt Ltd
        </p>

        <div className="space-y-6 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you book a room, submit an inquiry, or create an account at Hotel Kohinoor, we
              collect personal details such as your full name, email address, phone number, check-in
              and check-out dates, and guest preferences.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To process and confirm your room or banquet reservations.</li>
              <li>To communicate booking updates, check-in instructions, and support responses.</li>
              <li>To comply with local hospitality and government ID verification regulations.</li>
              <li>To improve our website, services, and guest experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              3. Data Security & Sharing
            </h2>
            <p>
              We do not sell or rent your personal information to third parties. Your data is stored
              securely and shared only with authorized hotel staff or payment/verification partners
              strictly as required to fulfill your reservation or comply with law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              4. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or wish to update or delete your
              personal data, please contact us at{" "}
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
