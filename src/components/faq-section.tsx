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
    <section aria-label="Frequently asked questions" className="w-full px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto overflow-hidden">
      <div className={centered ? "mx-auto max-w-3xl" : "w-full"}>
        {!centered && (
          <div className="mb-5 sm:mb-7">
            <h2 className="text-3xl font-medium tracking-tight text-brand sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-neutral-500">
              Everything you need to know about staying with us, location connectivity, dining, and travel guidance in Bhabua.
            </p>
          </div>
        )}

        <div className="flex w-full flex-col divide-y divide-[color:var(--hotel-line,#e5dbce)]">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(index)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-medium text-neutral-900 transition-colors group-hover:text-amber-800 sm:text-lg">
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
                      <p className="mt-3 pr-8 text-xs font-light leading-relaxed text-neutral-600 sm:text-sm">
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
