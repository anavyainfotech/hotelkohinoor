"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Users, Maximize2, ArrowRight } from "lucide-react";
import { DELUXE_COVER_IMAGE, STANDARD_DOUBLE_COVER_IMAGE, SUPER_DELUXE_COVER_IMAGE } from "@/data/rooms-data";

const rooms = [
  {
    id: "room-super-deluxe-ac",
    title: "Super Deluxe AC Room",
    priceNote: "5% GST extra",
    image: SUPER_DELUXE_COVER_IMAGE,
    guests: "2\u20133 guests",
    size: "320 sq ft",
    features: ["Split AC", "King Bed", "Smart TV", "Geyser"]
  },
  {
    id: "room-deluxe-double-ac",
    title: "Deluxe Double AC (Geyser)",
    priceNote: "5% GST extra",
    image: DELUXE_COVER_IMAGE,
    guests: "2 guests",
    size: "260 sq ft",
    features: ["Split AC", "Geyser", "Wi-Fi", "LED TV"]
  },
  {
    id: "room-standard-double-ac",
    title: "Standard Double Bed AC",
    priceNote: "5% GST extra",
    image: STANDARD_DOUBLE_COVER_IMAGE,
    guests: "2 guests",
    size: "220 sq ft",
    features: ["AC", "Geyser", "Wi-Fi", "Parking"]
  },
  {
    id: "room-standard-single-ac",
    title: "Standard Single Bed AC",
    priceNote: "5% GST extra",
    image: "/room-deluxe.jpg",
    guests: "1\u20132 guests",
    size: "160 sq ft",
    features: ["AC", "Geyser", "Wi-Fi", "Room Service"]
  },
];

export function RoomsSection() {
  const [rates, setRates] = useState<Map<string, number> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/rooms", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return;
        const { rooms } = await response.json() as { rooms: Array<{ id: string; price: number }> };
        if (Array.isArray(rooms)) setRates(new Map(rooms.map(({ id, price }) => [id, price])));
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) console.error("Could not load featured room rates:", error);
      });
    return () => controller.abort();
  }, []);

  const featuredRooms = rates ? rooms.filter((room) => rates.has(room.id)) : rooms;
  if (featuredRooms.length === 0) return null;
  return (
    <section className="overflow-hidden">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 sm:mb-6 gap-3">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
              Accommodations
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 mt-1 leading-tight">
              Explore Our Hotel Rooms in Bhabua
            </h2>
            <p className="mt-2 text-sm text-neutral-500 font-light max-w-xl">
              Relax in tastefully designed rooms equipped with modern comforts in Bhabua.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[color:var(--hotel-control-line)] hover:border-black bg-white hover:bg-black text-neutral-900 hover:text-white text-xs sm:text-sm font-medium tracking-wide transition-all active:scale-95 group cursor-pointer"
            >
              <span>View All Rooms</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {featuredRooms.map((room, index) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-sm bg-white transition-shadow hover:shadow-md hover:shadow-amber-950/5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--hotel-inset)]">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  sizes="(min-width: 1440px) 330px, (min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col px-4 py-3">
                <h3 className="font-poppins text-base font-semibold leading-snug text-neutral-900 sm:min-h-[2.75em] sm:text-lg">
                  {room.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-neutral-700">
                  <span className="inline-flex items-center gap-1.5">
                    <Users aria-hidden="true" size={14} className="text-amber-800" />
                    {room.guests}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 aria-hidden="true" size={14} className="text-amber-800" />
                    {room.size}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-5 text-neutral-600">
                  {room.features.join(" \u00b7 ")}
                </p>

                <div className="mt-auto pt-3">
                  <div className="pt-2">
                    <p className="flex flex-wrap items-baseline gap-x-1.5 text-xs text-neutral-600">
                      <span className="text-lg font-semibold text-neutral-900">{rates ? "₹" + rates.get(room.id)?.toLocaleString("en-IN") : "Check rate"}</span>
                      {rates && <span>/ night</span>}
                    </p>
                    <p className="text-[11px] text-neutral-600">{room.priceNote}</p>
                  </div>

                  <Link
                    href={`/book?room=${encodeURIComponent(room.id)}`}
                    aria-label={`Book ${room.title}`}
                    className="mt-2.5 inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-sm bg-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                  >
                    Book Room
                    <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
