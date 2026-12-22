"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FaqSection } from "@/components/faq-section";
import { ROOMS_DATA, DetailedRoomData } from "@/data/rooms-data";
import { AmenityIcon } from "@/components/amenity-icon";
import { isContactOnlyRoom } from "@/lib/room-pricing";
import {
  Users,
  Maximize2,
  Wind,
  CalendarCheck,
  Eye,
  Search,
  X,
} from "lucide-react";

const bookingFaqs = [
  {
    question: "How much does a room cost?",
    answer: "Compare the nightly rates above. Select your dates and guest count to check availability and see the total including applicable taxes and extra guest charges.",
  },
  {
    question: "When can I check in?",
    answer: "Check-in starts at noon and check-out is by 11 AM.",
  },
  {
    question: "What ID do I need?",
    answer: <>Each guest needs a valid government-issued photo ID at check-in. See the <Link href="/terms-and-conditions" className="underline">stay terms</Link>.</>,
  },
  {
    question: "Can I cancel my booking?",
    answer: <>Read the <Link href="/refund-policy" className="underline">cancellation and refund policy</Link> before reserving.</>,
  },
];

export default function RoomsPage() {
  const [query, setQuery] = React.useState("");
  const [rooms, setRooms] = React.useState(ROOMS_DATA);

  React.useEffect(() => {
    const controller = new AbortController();
    fetch("/api/rooms", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const data = await response.json() as {
          rooms?: Array<{ slug: string; price: number }>;
          error?: string;
        };
        if (!response.ok || !Array.isArray(data.rooms)) {
          throw new Error(data.error || "Could not load current room rates.");
        }
        const currentRooms = new Map(data.rooms.map((room) => [room.slug, room]));
        setRooms(
          ROOMS_DATA
            .filter((room) => isContactOnlyRoom(room.slug) || currentRooms.has(room.slug))
            .map((room) => {
              const currentRoom = currentRooms.get(room.slug);
              return currentRoom
                ? { ...room, price: currentRoom.price.toLocaleString("en-IN") }
                : room;
            })
        );
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          console.error("Could not load current room rates:", error);
        }
      });

    return () => controller.abort();
  }, []);

  const filteredRooms = React.useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return rooms;
    return rooms.filter((room) =>
      room.title.toLowerCase().includes(q) ||
      room.type.toLowerCase().includes(q) ||
      room.description.toLowerCase().includes(q) ||
      room.bed.toLowerCase().includes(q) ||
      room.amenities.some((a) => a.name.toLowerCase().includes(q))
    );
  }, [query, rooms]);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />

      {/* Page Header */}
      <section className="pt-6 sm:pt-10 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto border-b border-neutral-100">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
          Hotel Kohinoor • Jai Prakash Chowk, Ward No. 4, Chainpur Road
        </span>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 mt-2">
          Hotel Rooms in Bhabua – Explore Rooms &amp; Prices
        </h1>
        <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-neutral-600 font-light max-w-2xl leading-relaxed">
          Compare single and double AC rooms, or choose a cooler room for a budget stay in Bhabua. Select a room to check features, rates and availability before booking. For group events, explore our meeting and banquet spaces below.
        </p>

        {/* Search Box */}
        <div className="mt-6">
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
            />
            <input
              type="text"
              aria-label="Search rooms, beds and amenities"
              placeholder="Search rooms, beds, amenities…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:border-black focus:outline-none transition-colors placeholder:text-neutral-400"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black transition-colors cursor-pointer"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Rooms List Section */}
      <section className="py-4 sm:py-6 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        {filteredRooms.length > 0 ? (
          <div className="space-y-4">
            {filteredRooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-neutral-500 text-sm">
              No rooms found
              {query ? (
                <>
                  {" "}for{" "}
                  <span className="font-semibold text-neutral-900">
                    &ldquo;{query}&rdquo;
                  </span>
                </>
              ) : null}
              .
            </p>
            <button
              onClick={() => {
                setQuery("");
              }}
              className="mt-3 text-xs font-medium underline underline-offset-4 text-neutral-700 hover:text-black transition-colors cursor-pointer"
            >
              Clear search
            </button>
          </div>
        )}
      </section>

      <div className="pb-10 pt-8 sm:pb-14 sm:pt-10">
        <FaqSection centered items={bookingFaqs} />
      </div>
      <Footer />
    </div>
  );
}

function RoomCard({ room }: { room: DetailedRoomData }) {
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);

  return (
    <div className="rounded-2xl border border-neutral-200/80 bg-white transition-all overflow-hidden flex flex-col lg:flex-row hover:border-neutral-300">
      {/* Left: Main Image + Right-side Vertical Thumbnails */}
      <div className="flex flex-row w-full lg:w-[480px] shrink-0 h-64 sm:h-72 lg:h-auto bg-neutral-100">
        {/* Main Display Image */}
        <div className="relative flex-1 h-full overflow-hidden bg-neutral-100 group">
          <Image
            src={room.images[activeImageIndex] || room.images[0]}
            alt={room.slug === "rooftop-banquet-marriage-hall" ? "Example banquet setup" : room.title}
            fill
            sizes="(min-width: 1024px) 400px, calc(100vw - 80px)"
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          {room.slug === "rooftop-banquet-marriage-hall" && <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-1 text-xs text-white">Illustrative venue photo</span>}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 flex-wrap">
            <span className="bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-white text-[10px] font-medium uppercase tracking-wider">
              {room.type}
            </span>
            <span className="bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-white text-[10px] font-medium">
              {room.floor}
            </span>
          </div>
        </div>

        {/* Vertical Thumbnails on Right of Main Image */}
        {room.images.length > 1 && <div className="flex flex-col w-16 sm:w-20 shrink-0 h-full justify-between">
          {room.images.slice(0, 3).map((img, idx) => (
            <button
              key={idx}
              type="button"
              aria-pressed={activeImageIndex === idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`relative flex-1 w-full overflow-hidden border-l border-white/50 transition-all cursor-pointer ${
                activeImageIndex === idx
                  ? "opacity-100"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${room.title} preview ${idx + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>}
      </div>

      {/* Middle: Details, Specs & Amenities */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white border-t lg:border-t-0 lg:border-l lg:border-r border-neutral-100">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 tracking-tight">
              {room.title}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1.5 leading-relaxed line-clamp-2">
            {room.description}
          </p>

          {/* Meta Specifications */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-neutral-600 mt-3 pb-3 border-b border-neutral-100">
            <span className="inline-flex items-center gap-1.5 font-medium text-neutral-800">
              <Users size={14} className="text-neutral-500" />
              {room.guests}
            </span>
            <span className="text-neutral-300">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-neutral-800">
              <Maximize2 size={14} className="text-neutral-500" />
              {room.size}
            </span>
            <span className="text-neutral-300">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-neutral-800">
              <Wind size={14} className="text-neutral-500" />
              {room.bed}
            </span>
          </div>

          {/* Feature icons only; full labels are shown on the room detail page. */}
          <div className="flex flex-wrap gap-2 mt-3.5" aria-label="Room features">
            {room.amenities.slice(0, 6).map((item) => (
              <span
                key={item.name}
                role="img"
                aria-label={item.name}
                className="inline-flex items-center justify-center w-9 h-9 text-neutral-700 bg-neutral-50/70 border border-neutral-100 rounded-lg"
              >
                <AmenityIcon name={item.iconName} className="w-4 h-4 text-neutral-700" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Pricing & Action Buttons */}
      <div className="p-5 sm:p-6 w-full lg:w-64 shrink-0 bg-white flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-medium">
              Tariff
            </span>
          </div>

          {isContactOnlyRoom(room.slug) ? (
            <p className="mt-1 text-sm font-medium text-neutral-800">Contact for pricing</p>
          ) : (
            <>
              <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl sm:text-3xl font-bold text-neutral-900 font-poppins">
                  ₹{room.price}
                </span>
                <span className="text-xs text-neutral-500 font-light">{room.period}</span>
              </div>
              <span className="text-[11px] text-neutral-400 block mt-1">
                {Number(room.price.replace(/,/g, "")) > 1000
                  ? "5% GST extra • ₹250 per extra guest (max 3) • Pay at Hotel"
                  : "No GST • ₹250 per extra guest (max 3) • Pay at Hotel"}
              </span>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2">
          {/* Primary Action: Book Now */}
          {isContactOnlyRoom(room.slug) ? (
            <a
              href="tel:06189223608"
              className="w-full py-2.5 px-4 rounded-lg bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <CalendarCheck size={14} />
              <span>Call to Enquire</span>
            </a>
          ) : (
            <Link
              href={`/book?room=${encodeURIComponent(room.slug)}`}
              className="w-full py-2.5 px-4 rounded-lg bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <CalendarCheck size={14} />
              <span>Check Availability</span>
            </Link>
          )}

          {/* Secondary Action: See Details (Dedicated Page) */}
          <Link
            href={`/rooms/${room.slug}`}
            prefetch={false}
            className="w-full py-2.5 px-4 rounded-lg border border-neutral-300 bg-white text-neutral-800 hover:text-black hover:border-black text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
          >
            <Eye size={14} />
            <span>See Details</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
