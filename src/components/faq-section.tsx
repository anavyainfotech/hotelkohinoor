"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What are the standard check-in and check-out times at Hotel Kohinoor?",
    answer:
      "Standard check-in starts at 12:00 PM and check-out is by 11:00 AM. Early check-in or late check-out is available upon request subject to room availability.",
  },
  {
    question: "How far is Maa Mundeshwari Temple from the hotel?",
    answer:
      "The historic Maa Mundeshwari Temple is approximately 12 to 14 km (around 25–30 minutes drive) from Hotel Kohinoor at Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101. Our front desk can also assist you with local taxi or auto arrangements.",
  },
  {
    question: "Do you have power backup and 24-hour room service?",
    answer:
      "Yes, we have full generator power backup to ensure uninterrupted electricity and AC operation, alongside 24/7 front desk and in-room dining services.",
  },
  {
    question: "Is secure parking available on the premises?",
    answer:
      "Yes, dedicated parking space is available for guests traveling by car or personal vehicles with safety and assistance.",
  },
  {
    question: "What dining and food options are available?",
    answer:
      "We provide in-house kitchen dining offering fresh vegetarian and non-vegetarian multi-cuisine dishes (North Indian, Chinese, etc.) prepared fresh and served directly to your room.",
  },
  {
    question: "How can I reach Hotel Kohinoor from the railway station or bus stand?",
    answer:
      "The Bhabua Bus Stand is just 3 km away. For train travelers, Bhabua Road (Mohania) Railway Station is the nearest major railhead, well connected by direct autos and taxis to our hotel at Jai Prakash Chowk, Ward No. 4, Chainpur Road.",
  },
];

interface FaqSectionProps {
  items?: ReadonlyArray<{ question: string; answer: React.ReactNode }>;
  centered?: boolean;
}

export function FaqSection({ items = faqs, centered = false }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section aria-label="Frequently asked questions" className="px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto overflow-hidden">
      <div className={centered ? "mx-auto max-w-3xl" : "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14"}>
        {/* Left Column: Heading & Subtitle */}
        {!centered && <div className="lg:col-span-5 flex flex-col justify-start">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 mt-1 leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-neutral-500 font-light leading-relaxed max-w-md">
            Everything you need to know about staying with us, location connectivity, dining, and travel guidance in Bhabua.
          </p>

          <div className="mt-8 p-5 rounded-sm bg-[var(--hotel-ivory,#fdfcfa)] border border-[color:var(--hotel-line,#e5dbce)]">
            <h4 className="text-sm font-medium text-neutral-900">Have a specific request?</h4>
            <p className="text-xs text-neutral-500 font-light mt-1">
              Feel free to call our 24/7 reception desk directly for room bookings or group inquiries.
            </p>
            <a
              href="tel:06189223608"
              className="mt-4 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-black text-white text-xs font-medium tracking-wide hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Call: 06189-223608
            </a>
          </div>
        </div>}

        {/* Right Column: Accordion */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-[color:var(--hotel-line,#e5dbce)]">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-amber-800 transition-colors">
                    {faq.question}
                  </span>
                  <span aria-hidden="true" className="w-8 h-8 rounded-full bg-[var(--hotel-inset,#faf8f5)] flex items-center justify-center shrink-0 text-neutral-700 transition-transform duration-200">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed pr-8">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
