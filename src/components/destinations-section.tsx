"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Navigation, ArrowUpRight, ArrowRight } from "lucide-react";

const destinations = [
  {
    title: "Maa Mundeshwari Temple",
    category: "Oldest Temple in India",
    distance: "12 km from Hotel",
    time: "25 mins drive",
    image: "/mundeshwari-temple.jpg",
    href: "/destinations/mundeshwari-temple",
    description: "Perched atop Pawra Hill, this 4th-century Gupta-period octagonal stone shrine is India's oldest functional temple.",
  },
  {
    title: "Telhar Kund Waterfall",
    category: "Cascading Waterfall & Nature",
    distance: "32 km from Hotel",
    time: "45 mins drive",
    image: "/telhar-kund-waterfall-hero.png",
    href: "/destinations/telhar-kund",
    description: "An 80-meter breathtaking waterfall cascading into a deep pool nestled inside the lush Kaimur valley.",
  },
  {
    title: "Karamchat Dam",
    category: "Eco-Tourism & Lake Views",
    distance: "26 km from Hotel",
    time: "35 mins drive",
    image: "/karamchat-dam.jpg",
    href: "/destinations/karamchat-dam",
    description: "A serene water reservoir on the Durgavati River surrounded by green hills, ideal for scenic photography.",
  },
  {
    title: "Karkatgarh Waterfall",
    category: "Crocodile Sanctuary & Views",
    distance: "38 km from Hotel",
    time: "50 mins drive",
    image: "/karkatgarh-2.jpg",
    href: "/destinations/karkatgarh",
    description: "A wide natural waterfall and eco-adventure spot, known as a natural crocodile sanctuary and tranquil picnic site.",
  },
];

export function DestinationsSection() {
  return (
    <section className="bg-[#fcfbf9] border-y border-neutral-100 py-12 sm:py-16 overflow-hidden">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Title, Paragraph on Left & See More Button on Right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Explore Kaimur
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 mt-1 leading-tight">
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
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-neutral-300 hover:border-black bg-white hover:bg-black text-neutral-900 hover:text-white text-xs sm:text-sm font-medium tracking-wide transition-all active:scale-95 group cursor-pointer"
          >
            <span>See More</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Grid of Minimal Full-Image Cards without shadow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
              className="group relative h-80 sm:h-96 w-full rounded-sm overflow-hidden cursor-pointer border border-neutral-200/80 transition-all duration-300"
            >
            {/* Background Image */}
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
            />

            {/* Permanent Subtle Gradient for Title Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-300" />

            {/* Darker Blur Overlay on Hover */}
            <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Top Distance Tag */}
            <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-sm bg-black/60 backdrop-blur-md text-white text-[11px] font-medium z-10">
              <Navigation size={11} className="text-amber-400" />
              <span>{item.distance}</span>
            </div>

            {/* Bottom Content Area */}
            <div className="absolute inset-x-0 bottom-0 p-5 z-10 flex flex-col justify-end">
              {/* Category */}
              <span className="text-[10px] uppercase tracking-wider font-semibold text-neutral-300 mb-1">
                {item.category}
              </span>

              {/* Title (Always visible over image) */}
              <h3 className="text-lg sm:text-xl font-medium text-white leading-snug">
                {item.title}
              </h3>

              {/* Hidden Details: Shows on Hover */}
              <div className="max-h-0 opacity-0 group-hover:max-h-36 group-hover:opacity-100 transition-all duration-300 ease-out overflow-hidden">
                <p className="text-xs text-neutral-200 mt-2 font-light leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center justify-between pt-3 mt-2 border-t border-white/20 text-xs text-amber-300 font-medium">
                  <span>{item.time}</span>
                  <span className="flex items-center gap-0.5 text-white">
                    Explore
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </Link>
        ))}
      </div>
      </div>
    </section>
  );
}
