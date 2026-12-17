"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { CarFront, CheckCircle2, Clock, MapPin, Utensils, Users } from "lucide-react";

const facilities = [
  {
    icon: CarFront,
    title: "On-Site Parking",
    description: "Guest parking within the hotel premises.",
    href: "/amenities",
  },
  {
    icon: Clock,
    title: "24/7 Front Desk",
    description: "Round-the-clock help with check-in and local travel.",
    href: "/contact",
  },
  {
    icon: Utensils,
    title: "In-House Dining",
    description: "Vegetarian and non-vegetarian meals, with room service.",
    href: "/dining",
  },
  {
    icon: Users,
    title: "Rooftop Banquet",
    description: "Weddings, receptions and celebrations for 50 to 250 guests.",
    href: "/rooms/rooftop-banquet-marriage-hall",
  },
];

export function WelcomeSection() {

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Uploaded Reception Staff Image (rounded-sm) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative h-[460px] sm:h-[520px] w-full rounded-sm overflow-hidden border border-[color:var(--hotel-line)]">
              <Image
                src="/hotel-reception.jpg"
                alt="Hotel Kohinoor Reception Front Desk"
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-[50%_20%] hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hotel Details & Google Profile Insights */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Title with reduced font weight & no extra upper badge */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-tight">
            Stay at Hotel Kohinoor in Bhabua
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed font-light">
            Hotel Kohinoor is on Chainpur Road in Bhabua (also spelled Bhabhua), Kaimur. Our AC and cooler rooms are great for family stays, work trips, and visits to Maa Mundeshwari Temple (just 12 km away).
          </p>

          <ul className="mt-5 flex flex-col gap-2.5 text-sm text-neutral-700">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 text-amber-800" aria-hidden="true" />
              <span>Clean AC &amp; Cooler rooms at fair prices</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 text-amber-800" aria-hidden="true" />
              <span>24×7 Front Desk, Wi-Fi &amp; Power Backup</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 text-amber-800" aria-hidden="true" />
              <span>Free Parking &amp; CCTV Security</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 text-amber-800" aria-hidden="true" />
              <span>Easy access to Bus Stand &amp; Market</span>
            </li>
          </ul>

          {/* Action Call */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href="/rooms" className="flex items-center gap-2 px-7 py-3 rounded-full bg-black text-white hover:bg-neutral-800 text-sm font-normal tracking-wide shadow-md active:scale-95 transition-all cursor-pointer">
              <span>Explore Our Rooms</span>
            </Link>
            <a
              href="https://maps.google.com/?q=Hotel+Kohinoor+Jai+Prakash+Chowk+Chainpur+Road+Bhabua+Bihar+821101"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3 rounded-full border border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100 text-sm font-normal tracking-wide shadow-sm active:scale-95 transition-all cursor-pointer"
            >
              <MapPin size={16} aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </motion.div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" role="group" aria-label="Hotel facilities">
        {facilities.map(({ icon: Icon, title, description, href }) => (
          <Link
            key={title}
            href={href}
            className="flex min-w-0 items-center gap-4 rounded-xl border border-neutral-200/70 bg-[var(--hotel-ivory)] p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--hotel-inset)] hover:shadow-md sm:min-h-28"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full sm:size-14 bg-[var(--hotel-inset)] text-amber-800">
              <Icon aria-hidden="true" size={23} strokeWidth={1.65} />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold leading-snug text-neutral-900 sm:text-base">
                {title}
              </h3>
              <p className="mt-1.5 text-xs leading-normal text-neutral-600 sm:text-sm">{description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
