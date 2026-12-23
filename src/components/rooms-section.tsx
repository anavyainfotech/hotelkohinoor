"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { DELUXE_COVER_IMAGE, DOUBLE_BED_NON_AC_COVER_IMAGE, STANDARD_DOUBLE_COVER_IMAGE, SUPER_DELUXE_COVER_IMAGE } from "@/data/rooms-data";

const rooms = [
  {
    id: "room-super-deluxe-ac",
    title: "Super Deluxe AC Room",
    priceNote: "5% GST extra",
    image: SUPER_DELUXE_COVER_IMAGE,
    guests: "2\u20133 guests",
    size: "320 sq ft",
  },
  {
    id: "room-deluxe-double-ac",
    title: "Deluxe Double AC (Geyser)",
    priceNote: "5% GST extra",
    image: DELUXE_COVER_IMAGE,
    guests: "2 guests",
    size: "260 sq ft",
  },
  {
    id: "room-standard-double-ac",
    title: "Standard Double Bed AC",
    priceNote: "5% GST extra",
    image: STANDARD_DOUBLE_COVER_IMAGE,
    guests: "2 guests",
    size: "220 sq ft",
  },
  {
    id: "room-standard-single-ac",
    title: "Standard Single Bed AC",
    priceNote: "5% GST extra",
    image: "/room-deluxe.jpg",
    guests: "1\u20132 guests",
    size: "160 sq ft",
  },
  {
    id: "room-double-bed-non-ac",
    title: "Double Bed Non-AC (Cooler)",
    priceNote: "No GST",
    image: DOUBLE_BED_NON_AC_COVER_IMAGE,
    guests: "2\u20133 guests",
    size: "200 sq ft",
  },
  {
    id: "room-single-bed-non-ac",
    title: "Single Bed Non-AC (Cooler)",
    priceNote: "No GST",
    image: "/room-deluxe.jpg",
    imageNote: "Illustrative photo",
    guests: "1 guest",
    size: "140 sq ft",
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
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 sm:mb-6 gap-3">
          <div>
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
              className="inline-flex min-h-11 items-center text-sm font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand-hover"
            >
              View All Rooms
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {featuredRooms.map((room, index) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group flex min-w-0 flex-col"
            >
              <Link
                href={`/book?room=${encodeURIComponent(room.id)}`}
                aria-label={`Book ${room.title}`}
                className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-[var(--hotel-inset)]">
                  <Image
                    src={room.image}
                    alt={room.imageNote ? "" : room.title}
                    fill
                    sizes="(min-width: 1440px) 460px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                  />
                  {room.imageNote && <span className="absolute bottom-2 left-2 bg-black/75 px-2 py-1 text-xs text-white">{room.imageNote}</span>}
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1.5 pt-3">
                  <h3 className="font-[family-name:var(--hotel-heading-font)] text-xl font-medium leading-tight text-brand sm:text-2xl">
                    {room.title}
                  </h3>
                  <span className="justify-self-end whitespace-nowrap rounded-sm bg-neutral-200/60 px-2 py-1 text-xs font-medium text-foreground xl:text-sm">
                    {rates ? `\u20b9${rates.get(room.id)?.toLocaleString("en-IN")} / night` : "Check rate"}
                  </span>
                  <p className="text-sm leading-5 text-foreground">
                    {room.guests} {"\u00b7"} {room.size}
                  </p>
                  <p className="text-right text-xs leading-5 text-neutral-600">{room.priceNote}</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
