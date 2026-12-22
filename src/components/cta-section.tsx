"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, PhoneCall, CheckCircle2 } from "lucide-react";
import { STANDARD_DOUBLE_COVER_IMAGE } from "@/data/rooms-data";

export function CtaSection() {
  const perks = [
    "Best Rate Guarantee & Direct Booking Perks",
    "Complimentary High-Speed Wi-Fi & Breakfast",
    "Early Check-In / Late Check-Out (Subject to availability)",
  ];

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto overflow-hidden">
      <div className="bg-white text-neutral-900 rounded-sm border border-[color:var(--hotel-line)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Column: Image exactly matched to right side height */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 relative h-[360px] sm:h-[400px] lg:h-auto lg:min-h-[420px] lg:self-stretch w-full overflow-hidden"
          >
            <Image
              src={STANDARD_DOUBLE_COVER_IMAGE}
              alt="Standard Double Bed AC room with a seating area at Hotel Kohinoor"
              fill
              sizes="(min-width: 1440px) 720px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

          {/* Right Column: CTA Content & Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-center"
          >
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400 block mb-2">
              Plan Your Perfect Stay
            </span>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-tight">
              Book Your Hotel Room in Bhabua
            </h2>

            <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
              Check room availability and review the rate and booking terms for your dates.
            </p>

            {/* Perks List */}
            <div className="mt-5 space-y-2.5">
              {perks.map((perk) => (
                <div key={perk} className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-700 font-light">
                  <CheckCircle2 size={16} className="text-amber-800 shrink-0" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/rooms" className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-black text-white hover:bg-neutral-800 text-sm font-medium tracking-wide transition-all active:scale-95 group cursor-pointer shadow-sm">
                <span>Book Your Stay</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[color:var(--hotel-control-line)] hover:border-black bg-transparent text-neutral-900 text-sm font-medium tracking-wide transition-all active:scale-95 cursor-pointer">
                <PhoneCall size={16} className="text-neutral-700" />
                <span>Contact Desk</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
