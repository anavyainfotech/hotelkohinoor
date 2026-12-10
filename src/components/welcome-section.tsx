"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { CarFront, Clock, Utensils, Users } from "lucide-react";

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
            Hotel Kohinoor is on Chainpur Road in Bhabua (also spelled Bhabhua), Kaimur. Our AC and cooler rooms suit family stays, business trips and visits to Maa Mundeshwari Temple, about 12 km away.
          </p>

          {/* Action Call */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href="/rooms" className="flex items-center gap-2 px-7 py-3 rounded-full bg-black text-white hover:bg-neutral-800 text-sm font-normal tracking-wide shadow-md active:scale-95 transition-all cursor-pointer">
              <span>Explore Our Rooms</span>
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4" role="group" aria-label="Hotel facilities">
        {facilities.map(({ icon: Icon, title, description, href }) => (
          <Link
            key={title}
            href={href}
            className="flex min-w-0 items-center gap-4 rounded-lg bg-[var(--hotel-ivory)] px-4 py-4 transition-colors hover:bg-[var(--hotel-inset)] sm:min-h-28 sm:px-5"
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
