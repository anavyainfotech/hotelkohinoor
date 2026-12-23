"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ROOMS_DATA, DetailedRoomData } from "@/data/rooms-data";
import { isContactOnlyRoom } from "@/lib/room-pricing";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

export default function RoomsPage() {
  const [rooms, setRooms] = React.useState(ROOMS_DATA);
  const [roomType, setRoomType] = React.useState("all");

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

  const visibleRooms = rooms.filter(({ slug }) => {
    if (roomType === "all") return true;
    const type = isContactOnlyRoom(slug) ? "event" : slug.includes("-non-ac-") ? "non-ac" : "ac";
    return type === roomType;
  });

  return (
    <div className="min-h-screen bg-background text-foreground font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />

      {/* Page Header */}
      <section className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 border-b border-neutral-100 px-4 pt-3 pb-3 sm:gap-3 sm:px-6 sm:pt-5 sm:pb-4 lg:px-8 2xl:max-w-8xl">
        <h1 className="min-w-0 text-[clamp(1.25rem,5.7vw,1.65rem)] font-medium leading-tight tracking-tight text-brand sm:text-4xl lg:text-5xl">
          Explore Rooms and Prices
        </h1>
        <div className="relative shrink-0">
          <SlidersHorizontal aria-hidden="true" size={15} className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 text-brand sm:block" />
          <select
            aria-label="Filter rooms by type"
            value={roomType}
            onChange={(event) => setRoomType(event.target.value)}
            className="h-11 w-28 cursor-pointer appearance-none rounded-[12px] border border-neutral-300 bg-surface py-2 pr-6 pl-2.5 text-xs font-medium text-brand sm:w-auto sm:pr-8 sm:pl-9 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <option value="all">All rooms</option>
            <option value="ac">AC rooms</option>
            <option value="non-ac">Non-AC rooms</option>
            <option value="event">Event spaces</option>
          </select>
          <ChevronDown aria-hidden="true" size={15} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-brand" />
        </div>
      </section>

      {/* Room cards */}
      <section className="pt-3 pb-6 sm:pt-4 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        {visibleRooms.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {visibleRooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-sm text-neutral-500">No rooms match this filter.</p>
        )}
      </section>

      <Footer />
    </div>
  );
}

function RoomCard({ room }: { room: DetailedRoomData }) {
  const contactOnly = isContactOnlyRoom(room.slug);
  const isBanquet = room.slug === "rooftop-banquet-marriage-hall";

  return (
    <article className="group relative flex min-w-0 flex-col">
      <Link
        href={`/rooms/${room.slug}`}
        prefetch={false}
        aria-label={`View details for ${room.title}`}
        className="flex flex-1 flex-col after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-neutral-100">
          <Image
            src={room.images[0]}
            alt={isBanquet ? "Example banquet setup" : room.title}
            fill
            sizes="(min-width: 1440px) 460px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
          />
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1.5 pt-3">
          <h3 className="text-base font-medium leading-tight text-brand sm:text-lg xl:text-xl">{room.title}</h3>
          <p className="justify-self-end rounded-sm bg-neutral-200/60 px-2 py-1 text-right text-xs font-medium text-foreground xl:text-sm">
            {contactOnly ? "Contact for pricing" : `₹${room.price} ${room.period}`}
          </p>
          <p className="text-sm leading-5 text-neutral-600">{room.guests} {"·"} {room.size}</p>
          {!contactOnly && (
            <p className="text-right text-xs leading-5 text-neutral-600">
              {Number(room.price.replace(/,/g, "")) > 1000 ? "5% GST extra" : "No GST"}
            </p>
          )}
          {isBanquet && <p className="col-span-2 text-xs text-neutral-600">Illustrative venue photo</p>}
        </div>
      </Link>

      <Link
        href={contactOnly ? "tel:06189223608" : `/book?room=${encodeURIComponent(room.slug)}`}
        className="relative z-10 mt-1 inline-flex min-h-10 w-fit items-center text-sm font-medium text-brand underline underline-offset-4 hover:text-brand-hover"
      >
        {contactOnly ? "Call to Enquire" : "Check Availability"}
      </Link>
    </article>
  );
}
