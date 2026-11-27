"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Users, Maximize2, Wind, ArrowRight } from "lucide-react";

const rooms = [
  {
    id: "room-super-deluxe-ac",
    title: "Super Deluxe AC Room",
    type: "Room #112",
    originalPrice: "₹2,599",
    price: "₹1,999",
    discount: "23% OFF",
    period: "/ night",
    image: "/luxury-room.jpg",
    guests: "2-3 Guests",
    size: "320 sq ft",
  },
  {
    id: "room-deluxe-double-ac",
    title: "Deluxe Double AC (Geyser)",
    type: "Rooms 101, 109, 110, 111",
    originalPrice: "₹1,999",
    price: "₹1,499",
    discount: "25% OFF",
    period: "/ night",
    image: "/room-super-deluxe.jpg",
    guests: "2 Guests",
    size: "260 sq ft",
  },
  {
    id: "room-standard-double-ac",
    title: "Standard Double Bed AC",
    type: "Rooms 113, 114, 204, 208",
    originalPrice: "₹1,599",
    price: "₹1,199",
    discount: "25% OFF",
    period: "/ night",
    image: "/room-deluxe.jpg",
    guests: "2 Guests",
    size: "220 sq ft",
  },
  {
    id: "room-standard-single-ac",
    title: "Standard Single Bed AC",
    type: "Rooms 103, 115, 207",
    originalPrice: "₹1,199",
    price: "₹899",
    discount: "25% OFF",
    period: "/ night",
    image: "/room-deluxe.jpg",
    guests: "1 Guest",
    size: "160 sq ft",
  },
  {
    id: "room-double-bed-non-ac",
    title: "Double Bed Non-AC (Cooler)",
    type: "Rooms 102, 104, 108, 205, 210",
    originalPrice: "₹1,099",
    price: "₹799",
    discount: "27% OFF",
    period: "/ night",
    image: "/room-deluxe.jpg",
    guests: "2 Guests",
    size: "200 sq ft",
  },
  {
    id: "room-single-bed-non-ac",
    title: "Single Bed Non-AC (Cooler)",
    type: "Rooms 105-107, 203, 209",
    originalPrice: "₹699",
    price: "₹499",
    discount: "28% OFF",
    period: "/ night",
    image: "/room-deluxe.jpg",
    guests: "1 Guest",
    size: "140 sq ft",
  },
  {
    id: "room-group-hall-room",
    title: "Group Hall + Room (20 Person)",
    type: "Units 201 & 202 (2nd Floor)",
    originalPrice: "₹4,999",
    price: "₹3,499",
    discount: "30% OFF",
    period: "/ night",
    image: "/room-executive-suite.jpg",
    guests: "15-20 Guests",
    size: "650 sq ft",
  },
  {
    id: "room-banquet-marriage-hall",
    title: "Banquet & Marriage Hall",
    type: "Upper Floor Event Venue",
    originalPrice: "₹21,000",
    price: "₹15,000",
    discount: "28% OFF",
    period: "/ event",
    image: "/hero-hotel.jpg",
    guests: "50-250 Guests",
    size: "2500 sq ft",
  },
];

export function RoomsSection() {
  return (
    <section className="bg-[#fcfbf9] border-y border-neutral-100 py-12 sm:py-16 overflow-hidden">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
              Accommodations
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 mt-1 leading-tight">
              Featured Rooms & Suites
            </h2>
            <p className="mt-2 text-sm text-neutral-500 font-light max-w-xl">
              Relax in tastefully designed rooms equipped with modern comforts in Bhabua.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-neutral-300 hover:border-black bg-white hover:bg-black text-neutral-900 hover:text-white text-xs sm:text-sm font-medium tracking-wide transition-all active:scale-95 group cursor-pointer"
            >
              <span>View All Rooms</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Featured room row (1 col on mobile, 2 cols on tablet, 4 cols on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.slice(0, 4).map((room, index) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="group bg-white rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 border border-neutral-200/80"
            >
              <div>
                {/* Image */}
                <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Type Pill */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-sm text-white text-[10px] font-medium uppercase tracking-wider">
                    {room.type}
                  </div>
                </div>

                {/* Minimal Info */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-amber-800 transition-colors leading-snug">
                      {room.title}
                    </h3>
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-xs text-neutral-400 line-through font-light">{room.originalPrice}</span>
                    <span className="text-base font-semibold text-neutral-900">{room.price}</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {room.discount}
                    </span>
                    <span className="text-xs text-neutral-400 font-light ml-0.5">{room.period}</span>
                  </div>

                  {/* Specs */}
                  <div className="flex items-center gap-3 text-xs text-neutral-500 font-light mt-3 pt-3 border-t border-neutral-100 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Users size={13} className="text-neutral-400" />
                      {room.guests}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Maximize2 size={13} className="text-neutral-400" />
                      {room.size}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Wind size={13} className="text-neutral-400" />
                      AC
                    </span>
                  </div>
                </div>
              </div>

              {/* Minimal Clean Action Button */}
              <div className="p-4 sm:p-5 pt-0">
                <Link
                  href={`/book?room=${encodeURIComponent(room.id)}`}
                  className="w-full block py-2.5 rounded-full bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-medium tracking-wide transition-all active:scale-98 text-center cursor-pointer"
                >
                  Book Room
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
