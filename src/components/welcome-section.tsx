"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { BedDouble, ConciergeBell, MapPin, ShieldCheck } from "lucide-react";

export function WelcomeSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          {/* Title with reduced font weight & no extra upper badge */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-tight">
            Why Choose Hotel Kohinoor in Kaimur?
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed font-light">
            Hotel Kohinoor on Chainpur Road welcomes families, business travellers and guests visiting Kaimur. Compare AC and cooler rooms, check current rates and choose a room for your stay in Bhabua.
          </p>

          <ul className="mt-5 flex flex-col gap-2.5 text-sm text-neutral-700">
            <li className="flex items-center gap-2.5">
              <BedDouble size={18} className="shrink-0 text-brand" aria-hidden="true" />
              <span>Clean AC &amp; Cooler rooms at fair prices</span>
            </li>
            <li className="flex items-center gap-2.5">
              <ConciergeBell size={18} className="shrink-0 text-brand" aria-hidden="true" />
              <span>24×7 Front Desk, Wi-Fi &amp; Power Backup</span>
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck size={18} className="shrink-0 text-brand" aria-hidden="true" />
              <span>Free Parking &amp; CCTV Security</span>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={18} className="shrink-0 text-brand" aria-hidden="true" />
              <span>Easy access to Bus Stand &amp; Market</span>
            </li>
          </ul>

          {/* Action Call */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href="/rooms" className="flex items-center gap-2 px-7 py-3 rounded-xl bg-black text-white hover:bg-neutral-800 text-sm font-normal tracking-wide shadow-md active:scale-95 transition-all cursor-pointer">
              <span>Explore Our Rooms</span>
            </Link>
            <a
              href="https://maps.google.com/?q=Hotel+Kohinoor+Jai+Prakash+Chowk+Chainpur+Road+Bhabua+Bihar+821101"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand-hover"
            >
              Get Directions
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative h-[460px] sm:h-[520px] lg:h-[560px] w-full rounded-sm overflow-hidden border border-[color:var(--hotel-line)]">
              <Image
                src="/hotel-reception.jpg"
                alt="Hotel Kohinoor Reception Front Desk"
                fill
                sizes="(min-width: 1024px) 50vw, (min-width: 480px) 448px, 100vw"
                className="object-cover object-[50%_20%] hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
