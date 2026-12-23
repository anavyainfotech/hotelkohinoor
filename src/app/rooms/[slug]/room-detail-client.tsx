"use client";

import * as React from "react";
import Image from "next/image";
import { ParallaxHeroImage } from "@/components/parallax-hero-image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DetailedRoomData } from "@/data/rooms-data";
import { AmenityIcon } from "@/components/amenity-icon";
import { isContactOnlyRoom } from "@/lib/room-pricing";
import { trackEvent } from "@/lib/analytics";
import { BanquetEnquiryForm } from "@/components/banquet-enquiry-form";
import { ArrowRight, Phone, ShieldCheck, CheckCircle2, MapPin } from "lucide-react";

const detailsColumns = "mx-auto grid max-w-[1440px] gap-8 px-4 py-[clamp(2.5rem,5.5vw,6rem)] sm:px-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,7rem)] lg:px-8 2xl:max-w-8xl";
const primaryAction = "inline-flex min-h-11 items-center justify-center gap-3 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-brand-hover";

export default function RoomDetailClient({
  room,
  venueDetails,
}: {
  room: DetailedRoomData;
  venueDetails?: React.ReactNode;
}) {
  const isVenue = Boolean(venueDetails);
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

  const contactOnly = isContactOnlyRoom(room.slug);
  const stayDetails = [
    [isVenue ? "Capacity" : "Guests", room.guests],
    [isVenue ? "Layout" : "Room size", room.size],
    [isVenue ? "Setup" : "Bedding", room.bed],
    ["Floor", room.floor],
    ...(!isVenue ? [
      ["Check-in", "12:00 PM (24-hr check-in available)"],
      ["Check-out", "11:00 AM standard"],
    ] : []),
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar overHero />

      <main>
        <section aria-label="Room photos" className="relative h-[clamp(25rem,76svh,50rem)] w-full overflow-hidden bg-brand">
          <ParallaxHeroImage
            src={room.images[activeImageIndex] || room.images[0]}
            alt={isVenue ? "Example banquet setup with round tables and chandeliers" : room.title}
            sizes="100vw"
            fetchPriority="high"
            loading="eager"
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.58)_0%,transparent_28%,transparent_68%,rgba(0,0,0,0.65)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8 2xl:max-w-8xl">
            <p className="mb-2 text-xs font-medium text-white" aria-live="polite">
              {isVenue ? "Illustrative venue photo" : `Photo ${activeImageIndex + 1} of ${room.images.length}`}
            </p>
            {!isVenue && room.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]" role="group" aria-label="Choose a room photo">
                {room.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    aria-label={`Show photo ${index + 1}`}
                    aria-pressed={activeImageIndex === index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden border-2 transition-opacity sm:h-14 sm:w-20 ${
                      activeImageIndex === index ? "border-white" : "border-white/40 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image src={image} alt="" fill sizes="(min-width: 640px) 80px, 64px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="room-title" className="bg-background">
          <div className={detailsColumns}>
            <div className="min-w-0">
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-brand">{room.type}</p>
              <h1 id="room-title" className="text-3xl font-medium leading-tight tracking-tight text-brand sm:text-4xl xl:text-5xl">
                {room.title} at Hotel Kohinoor, Bhabua
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground sm:text-base xl:text-lg">{room.description}</p>

              <div aria-label={isVenue ? "Event booking" : "Room booking"} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                {contactOnly ? (
                  <p className="text-lg font-medium text-brand">Contact for pricing</p>
                ) : (
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-2xl font-semibold text-brand sm:text-3xl">{"₹"}{currentPrice}</span>
                    <span className="text-sm text-neutral-600">{room.period}</span>
                  </p>
                )}

                {isVenue ? (
                  <a href="#event-enquiry" className={primaryAction}>
                    Check Event Availability <ArrowRight size={16} aria-hidden="true" />
                  </a>
                ) : contactOnly ? (
                  <a href="tel:06189223608" className={primaryAction}>
                    Call to Enquire <Phone size={16} aria-hidden="true" />
                  </a>
                ) : isListed ? (
                  <Link href={`/book?room=${encodeURIComponent(room.slug)}`} className={primaryAction}>
                    Book This Room Now <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ) : (
                  <p className="max-w-xs text-xs text-amber-900">This room is temporarily unavailable for online booking. Please contact the hotel.</p>
                )}

                <a href="tel:06189223608" className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-brand underline underline-offset-4 hover:text-brand-hover sm:text-sm">
                  <Phone size={14} aria-hidden="true" />
                  Call Hotel: 06189-223608
                </a>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                {contactOnly
                  ? "Contact the hotel to discuss event dates and pricing"
                  : `${Number(currentPrice.replace(/,/g, "")) > 1000 ? "5% GST extra" : "No GST"} · ₹250 per extra guest (max 3) · Pay at Hotel`}
              </p>
            </div>

            <section aria-labelledby="stay-details-title">
              <h2 id="stay-details-title" className="mb-3 text-xs font-medium uppercase tracking-wider text-neutral-600">
                {isVenue ? "Venue details" : "Stay details"}
              </h2>
              <dl>
                {stayDetails.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start gap-3 border-t border-neutral-500/50 py-3 text-sm leading-relaxed text-foreground sm:py-3.5 sm:text-base">
                    <dt>{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </section>

        <section aria-label={isVenue ? "About the venue" : "About the room"}>
          <div className={detailsColumns}>
            <div className="min-w-0">
              <h2 className="text-2xl font-medium tracking-tight text-brand sm:text-3xl">{isVenue ? "About This Venue" : "About This Room"}</h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base xl:text-lg">{room.longDescription}</p>

              {!isVenue && (
                <ul className="mt-6 space-y-2.5 text-xs text-neutral-600 sm:text-sm" aria-label="Booking information">
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} aria-hidden="true" className="shrink-0 text-brand" />Instant Booking Pass &amp; Slip</li>
                  <li className="flex items-center gap-2"><ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-brand" />100% Power Backup with Heavy Generator</li>
                  <li className="flex items-start gap-2"><MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur {"–"} 821101</li>
                </ul>
              )}
            </div>

            {room.amenities.length > 0 && (
              <section aria-labelledby="room-amenities-title">
                <h2 id="room-amenities-title" className="text-2xl font-medium tracking-tight text-brand sm:text-3xl">All Included Amenities &amp; Facilities</h2>
                <ul className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {room.amenities.map((item) => (
                    <li key={item.name} className="flex min-w-0 items-start gap-2.5 text-sm leading-relaxed text-foreground">
                      <AmenityIcon name={item.iconName} className="mt-0.5 size-5 shrink-0 text-brand" />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {venueDetails && <div className="min-w-0">{venueDetails}</div>}
          </div>

          {isVenue && (
            <section id="event-enquiry" className="mx-auto mb-12 w-full max-w-xl px-4 sm:px-6">
              <h2 className="mb-4 text-center text-lg font-semibold text-brand">Check Event Availability</h2>
              <BanquetEnquiryForm />
            </section>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
