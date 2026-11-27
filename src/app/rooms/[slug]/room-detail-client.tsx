"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DetailedRoomData } from "@/data/rooms-data";
import { AmenityIcon } from "@/components/amenity-icon";
import {
  Users,
  Maximize2,
  Wind,
  ShieldCheck,
  CalendarCheck,
  Phone,
  ArrowLeft,
  Building,
  KeyRound,
  CheckCircle2,
  MapPin,
  Sparkles,
} from "lucide-react";

export default function RoomDetailClient({ room }: { room: DetailedRoomData }) {
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />

      {/* Breadcrumb Navigation */}
      <div className="bg-white">
        <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-1.5 text-neutral-600 hover:text-black font-medium transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Rooms</span>
          </Link>
          <div className="flex items-center gap-2 text-neutral-500">
            <MapPin size={13} className="text-neutral-400" />
            <span>Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101</span>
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
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded">
                {room.discount}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900">
              {room.title}
            </h1>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-sm text-neutral-400 line-through">₹{room.originalPrice}</span>
            <span className="text-3xl sm:text-4xl font-bold text-neutral-900 font-poppins">
              ₹{room.price}
            </span>
            <span className="text-xs text-neutral-500">{room.period}</span>
          </div>
        </div>

        {/* Big Hero Interactive Image Gallery without borders */}
        <div className="bg-white rounded-2xl p-0 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
            {/* Big Main Image (9 cols) */}
            <div className="lg:col-span-9 relative h-72 sm:h-96 md:h-[480px] rounded-2xl overflow-hidden bg-neutral-100">
              <Image
                src={room.images[activeImageIndex] || room.images[0]}
                alt={room.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="object-cover transition-all duration-500 ease-out"
              />
              <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-xs font-medium">
                Photo {activeImageIndex + 1} of {room.images.length}
              </div>
            </div>

            {/* Vertical Clickable Thumbnails Grid (3 cols) */}
            <div className="lg:col-span-3 grid grid-cols-4 lg:grid-cols-1 gap-2.5 sm:gap-3">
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
                    sizes="(max-width: 1024px) 25vw, 240px"
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Content: Left Details, Right Sticky Book Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (8 cols): Room Numbers, Specs, Long Desc, All Amenities */}
          <div className="lg:col-span-8 space-y-8">
            {/* Specific Physical Rooms Card */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-neutral-200/80">
              <div className="flex items-center gap-2 mb-2">
                <KeyRound size={18} className="text-neutral-900" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900">
                  Physical Room Numbers in this Category ({room.physicalRooms.length} Rooms)
                </h2>
              </div>
              <p className="text-xs text-neutral-500 mb-4">
                When you reserve this category, you can choose from these exact physical rooms:
              </p>

              <div className="flex flex-wrap gap-2.5">
                {room.physicalRooms.map((num) => (
                  <span
                    key={num}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-900 text-white text-xs font-semibold shadow-xs"
                  >
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    <span>{num}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Key Room Specifications */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-neutral-200/80">
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-4">
                Key Room Specifications
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                  <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Capacity</span>
                  <div className="mt-1 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <Users size={14} className="text-neutral-500" />
                    <span>{room.guests}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                  <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Room Size</span>
                  <div className="mt-1 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <Maximize2 size={14} className="text-neutral-500" />
                    <span>{room.size}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                  <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Bedding</span>
                  <div className="mt-1 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <Wind size={14} className="text-neutral-500" />
                    <span>{room.bed}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                  <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Floor Location</span>
                  <div className="mt-1 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <Building size={14} className="text-neutral-500" />
                    <span>{room.floor}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Description */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-neutral-200/80">
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-3">
                About This Room
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed font-light">
                {room.longDescription}
              </p>
            </div>

            {/* All Amenities with Beautiful Icons */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-neutral-200/80">
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-4 flex items-center gap-2">
                <Sparkles size={16} />
                <span>All Included Amenities & Facilities</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {room.amenities.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-neutral-50 border border-neutral-100"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white border border-neutral-200/60 flex items-center justify-center text-neutral-800 shrink-0">
                      <AmenityIcon name={item.iconName} className="w-4 h-4 text-neutral-800" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-neutral-800">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hotel Policies Strip */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-neutral-200/80 text-xs text-neutral-600 space-y-2.5">
              <h3 className="font-bold text-neutral-900 uppercase tracking-wider">Hotel Kohinoor Policies</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div>
                  <span className="font-semibold text-neutral-800 block">Check-in:</span>
                  <span>12:00 PM (24-hr check-in available)</span>
                </div>
                <div>
                  <span className="font-semibold text-neutral-800 block">Check-out:</span>
                  <span>11:00 AM standard</span>
                </div>
                <div>
                  <span className="font-semibold text-neutral-800 block">Cancellation:</span>
                  <span className="text-emerald-700 font-medium">Free cancellation up to 24 hrs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Sticky Booking Action Card */}
          <div className="lg:col-span-4 sticky top-6 space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-neutral-200/80">
              <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">
                Direct Booking Rate
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-base text-neutral-400 line-through">₹{room.originalPrice}</span>
                <span className="text-3xl sm:text-4xl font-bold text-neutral-900 font-poppins">
                  ₹{room.price}
                </span>
                <span className="text-xs text-neutral-500">{room.period}</span>
              </div>
              <span className="text-[11px] text-neutral-500 block mt-1">
                {room.slug === "rooftop-banquet-marriage-hall"
                  ? "Contact the hotel to discuss event dates and pricing"
                  : "Exclusive of 12% GST • Pay at Hotel Available"}
              </span>

              <div className="mt-6 pt-4 space-y-3">
                {room.slug === "rooftop-banquet-marriage-hall" ? (
                  <a
                    href="tel:06189223608"
                    className="w-full py-3.5 px-4 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-98"
                  >
                    <Phone size={16} />
                    <span>Call for Event Booking</span>
                  </a>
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

              <div className="mt-5 pt-4 space-y-2 text-[11px] text-neutral-500">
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
                  <span>Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
