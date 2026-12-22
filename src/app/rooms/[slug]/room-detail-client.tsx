"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DetailedRoomData } from "@/data/rooms-data";
import { AmenityIcon } from "@/components/amenity-icon";
import { isContactOnlyRoom } from "@/lib/room-pricing";
import { trackEvent } from "@/lib/analytics";
import { BanquetEnquiryForm } from "@/components/banquet-enquiry-form";
import {
  Users,
  Maximize2,
  Wind,
  ShieldCheck,
  CalendarCheck,
  Phone,
  ArrowLeft,
  Building,
  CheckCircle2,
  MapPin,
  Sparkles,
} from "lucide-react";

export default function RoomDetailClient({
  room,
  venueDetails,
}: {
  room: DetailedRoomData;
  venueDetails?: React.ReactNode;
}) {
  const isVenue = Boolean(venueDetails);
  const thumbnailColumns = room.images.length > 8
    ? { className: "lg:grid-cols-3", size: "80px" }
    : room.images.length > 4
      ? { className: "lg:grid-cols-2", size: "120px" }
      : { className: "lg:grid-cols-1", size: "240px" };
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [currentPrice, setCurrentPrice] = React.useState(room.price);
  const [isListed, setIsListed] = React.useState(true);
  const trackedRoom = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (isContactOnlyRoom(room.slug) || trackedRoom.current === room.slug) return;
    trackedRoom.current = room.slug;
    trackEvent("view_room", room.slug);
  }, [room.slug]);

  React.useEffect(() => {
    if (isContactOnlyRoom(room.slug)) return;
    const controller = new AbortController();
    fetch("/api/rooms", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const data = await response.json() as {
          rooms?: Array<{ slug: string; price: number }>;
          error?: string;
        };
        if (!response.ok || !Array.isArray(data.rooms)) {
          throw new Error(data.error || "Could not load current room rate.");
        }
        const currentRoom = data.rooms.find((item) => item.slug === room.slug);
        if (currentRoom) {
          setCurrentPrice(currentRoom.price.toLocaleString("en-IN"));
        } else {
          setIsListed(false);
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          console.error("Could not load current room rate:", error);
        }
      });

    return () => controller.abort();
  }, [room.slug]);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />

      {/* Breadcrumb Navigation */}
      <div className="bg-white">
        <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-1.5 text-neutral-600 hover:text-black font-medium transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Rooms</span>
          </Link>
          <div className="flex min-w-0 items-start gap-2 text-neutral-500 sm:items-center">
            <MapPin size={13} className="shrink-0 text-neutral-400" />
            <span className="min-w-0 break-words">Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101</span>
          </div>
        </div>
      </div>

      <main className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Title & Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs uppercase tracking-wider font-semibold text-neutral-700 bg-neutral-100 px-2.5 py-1 rounded">
                {room.type}
              </span>
              <span className="text-xs font-semibold text-neutral-700 bg-neutral-100 px-2.5 py-1 rounded">
                {room.floor}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900">
              {room.title} at Hotel Kohinoor, Bhabua
            </h1>
          </div>

          {isContactOnlyRoom(room.slug) ? (
            <span className="text-base font-semibold text-neutral-900">Contact for pricing</span>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-bold text-neutral-900 font-poppins">
                ₹{currentPrice}
              </span>
              <span className="text-xs text-neutral-500">{room.period}</span>
            </div>
          )}
        </div>

        {/* Big Hero Interactive Image Gallery without borders */}
        <div className="bg-white rounded-2xl p-0 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
            {/* Big Main Image (9 cols) */}
            <div className={`relative h-72 sm:h-96 md:h-[480px] rounded-2xl overflow-hidden bg-neutral-100 ${isVenue ? "lg:col-span-12" : "lg:col-span-9"}`}>
              <Image
                src={room.images[activeImageIndex] || room.images[0]}
                alt={isVenue ? "Example banquet setup with round tables and chandeliers" : room.title}
                fill
                priority
                sizes={isVenue ? "(min-width: 1440px) 1440px, 100vw" : "(max-width: 1024px) 100vw, 75vw"}
                className="object-cover transition-all duration-500 ease-out"
              />
              <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-xs font-medium">
                {isVenue ? "Illustrative venue photo" : `Photo ${activeImageIndex + 1} of ${room.images.length}`}
              </div>
            </div>

            {/* Vertical Clickable Thumbnails Grid (3 cols) */}
            {!isVenue && <div className={`lg:col-span-3 grid grid-cols-4 gap-2.5 sm:gap-3 ${thumbnailColumns.className}`}>
              {room.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative h-20 sm:h-24 lg:h-[110px] rounded-xl overflow-hidden transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? "ring-2 ring-black scale-98 shadow-sm"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${room.title} view ${idx + 1}`}
                    fill
                    sizes={`(max-width: 1024px) 25vw, ${thumbnailColumns.size}`}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="object-cover"
                  />
                </button>
              ))}
            </div>}
          </div>
        </div>

        {/* 2-Column Content: Left Details, Right Sticky Book Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (8 cols): Room details in one unified panel */}
          <div className="lg:col-span-8 bg-white p-5 sm:p-7 rounded-2xl border border-neutral-200/80">
            <div className="space-y-8">
              {/* Key Room Specifications */}
              {!isVenue && <section>
                <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-4">
                  Key Room Specifications
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 text-xs">
                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Capacity</span>
                    <div className="mt-1 font-semibold text-neutral-800 flex items-center gap-1.5">
                      <Users size={14} className="text-neutral-500" />
                      <span>{room.guests}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Room Size</span>
                    <div className="mt-1 font-semibold text-neutral-800 flex items-center gap-1.5">
                      <Maximize2 size={14} className="text-neutral-500" />
                      <span>{room.size}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Bedding</span>
                    <div className="mt-1 font-semibold text-neutral-800 flex items-center gap-1.5">
                      <Wind size={14} className="text-neutral-500" />
                      <span>{room.bed}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Floor Location</span>
                    <div className="mt-1 font-semibold text-neutral-800 flex items-center gap-1.5">
                      <Building size={14} className="text-neutral-500" />
                      <span>{room.floor}</span>
                    </div>
                  </div>
                </div>
              </section>}

              {/* Detailed Description */}
              <section>
                <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-3">
                  {isVenue ? "About This Venue" : "About This Room"}
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed font-light">
                  {room.longDescription}
                </p>
              </section>

              {/* All Amenities with Beautiful Icons */}
              {room.amenities.length > 0 && <section>
                <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-4 flex items-center gap-2">
                  <Sparkles size={16} />
                  <span>All Included Amenities & Facilities</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  {room.amenities.map((item) => (
                    <div key={item.name} className="flex items-center gap-3 text-neutral-800">
                      <div className="w-9 h-9 rounded-full bg-neutral-50 flex items-center justify-center shrink-0">
                        <AmenityIcon name={item.iconName} className="w-4 h-4 text-neutral-700" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium">{item.name}</span>
                    </div>
                  ))}
                </div>
              </section>}

              {/* Check-in and check-out information */}
              {venueDetails || <section className="text-xs text-neutral-600">
                <h3 className="font-bold text-neutral-900 uppercase tracking-wider mb-3">
                  Check-in & Check-out
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="font-semibold text-neutral-800 block">Check-in</span>
                    <span>12:00 PM (24-hr check-in available)</span>
                  </div>
                  <div>
                    <span className="font-semibold text-neutral-800 block">Check-out</span>
                    <span>11:00 AM standard</span>
                  </div>
                </div>
              </section>}
            </div>
          </div>

          {/* Right Column (4 cols): Sticky Booking Action Card */}
          <div className="lg:col-span-4 sticky top-6 space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-neutral-200/80">
              <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">
                {isContactOnlyRoom(room.slug) ? "Event Enquiry" : "Direct Booking Rate"}
              </span>
              {isContactOnlyRoom(room.slug) ? (
                <p className="mt-1 text-lg font-semibold text-neutral-900">Contact for pricing</p>
              ) : (
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold text-neutral-900 font-poppins">
                    ₹{currentPrice}
                  </span>
                  <span className="text-xs text-neutral-500">{room.period}</span>
                </div>
              )}
              <span className="text-[11px] text-neutral-500 block mt-1">
                {isContactOnlyRoom(room.slug)
                  ? "Contact the hotel to discuss event dates and pricing"
                  : `${Number(currentPrice.replace(/,/g, "")) > 1000 ? "5% GST extra" : "No GST"} • ₹250 per extra guest (max 3) • Pay at Hotel`}
              </span>

              <div className="mt-6 pt-4 space-y-3">
                {isVenue ? (
                  <section id="event-enquiry">
                    <h2 className="mb-4 text-lg font-semibold">Check Event Availability</h2>
                    <BanquetEnquiryForm />
                  </section>
                ) : isContactOnlyRoom(room.slug) ? (
                  <a
                    href="tel:06189223608"
                    className="w-full py-3.5 px-4 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-98"
                  >
                    <Phone size={16} />
                    <span>Call to Enquire</span>
                  </a>
                ) : !isListed ? (
                  <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900">
                    This room is temporarily unavailable for online booking. Please contact the hotel.
                  </p>
                ) : (
                  <Link
                    href={`/book?room=${encodeURIComponent(room.slug)}`}
                    className="w-full py-3.5 px-4 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-98"
                  >
                    <CalendarCheck size={16} />
                    <span>Book This Room Now</span>
                  </Link>
                )}

                <a
                  href="tel:06189223608"
                  className="w-full py-3 px-4 rounded-xl bg-neutral-100 text-neutral-800 hover:bg-neutral-200 text-xs font-medium text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone size={14} />
                  <span>Call Hotel: 06189-223608</span>
                </a>
              </div>

              {!isVenue && <div className="mt-5 pt-4 space-y-2 text-[11px] text-neutral-500">
                <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 size={14} />
                  <span>Instant Booking Pass & Slip</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-neutral-600" />
                  <span>100% Power Backup with Heavy Generator</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-neutral-600" />
                  <span>Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101</span>
                </div>
              </div>}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
