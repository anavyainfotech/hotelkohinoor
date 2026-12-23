"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Navigation } from "lucide-react";

const destinations = [
  {
    title: "Maa Mundeshwari Temple",
    category: "Oldest Temple in India",
    distance: "12 km from Hotel",
    image: "/mundeshwari-temple.jpg",
    href: "/destinations/mundeshwari-temple",
  },
  {
    title: "Telhar Kund Waterfall",
    category: "Cascading Waterfall & Nature",
    distance: "32 km from Hotel",
    image: "/telhar-kund-waterfall-hero.png",
    href: "/destinations/telhar-kund",
  },
  {
    title: "Karamchat Dam",
    category: "Eco-Tourism & Lake Views",
    distance: "26 km from Hotel",
    image: "/karamchat-dam.jpg",
    href: "/destinations/karamchat-dam",
  },
];

export function DestinationsSection() {
  return (
    <section className="overflow-hidden">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Title, Paragraph on Left & See More Button on Right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4">
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-tight">
            Popular Destinations Near Bhabua
          </h2>
          <p className="mt-2 text-sm text-neutral-500 font-light max-w-xl">
            From the sacred hills of Maa Mundeshwari to the roaring cascades of Telhar Kund, experience the natural wonders and heritage of Kaimur, all easily accessible from Hotel Kohinoor.
          </p>
        </div>

        {/* Right: See More Button without heavy shadow */}
        <div className="shrink-0">
          <Link
            href="/destinations"
            className="inline-flex min-h-11 items-center text-sm font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand-hover"
          >
            See More
          </Link>
        </div>
      </div>

      {/* Grid of Minimal Full-Image Cards without shadow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {destinations.map((item, index) => (
          <Link
            key={item.title}
            href={item.href}
            className="block"
          >
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
              className="group relative h-[24rem] sm:h-[28rem] lg:h-[31rem] w-full rounded-sm overflow-hidden cursor-pointer border border-[color:var(--hotel-line)] transition-all duration-300"
            >
            {/* Background Image */}
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(min-width: 1440px) 460px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-center motion-safe:group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />

            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-linear-to-t from-black/80 via-black/35 to-transparent" />

            {/* Top Distance Tag */}
            <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-sm bg-black/60 backdrop-blur-md text-white text-[11px] font-medium z-10">
              <Navigation size={11} className="text-amber-400" />
              <span>{item.distance}</span>
            </div>

            {/* Bottom Content Area */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
              {/* Category */}
              <span className="text-[10px] uppercase tracking-wider font-semibold text-neutral-300 mb-1">
                {item.category}
              </span>

              {/* Title (Always visible over image) */}
              <h3 className="text-lg sm:text-xl font-medium text-white leading-snug">
                {item.title}
              </h3>
            </div>
          </motion.div>
        </Link>
        ))}
      </div>
      </div>
    </section>
  );
}
