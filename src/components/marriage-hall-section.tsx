import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Users } from "lucide-react";

export function MarriageHallSection() {
  return (
    <section aria-labelledby="wedding-venue-title">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-sm bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="flex flex-col justify-center px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-800">
              <span aria-hidden="true" className="h-px w-6 bg-amber-700/50" />
              Weddings &amp; Celebrations
            </p>
            <h2 id="wedding-venue-title" className="mt-2 max-w-xl text-3xl text-neutral-900">
              Rooftop Banquet &amp; Marriage Hall
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-6 text-neutral-600">
              Host your wedding, reception or family celebration at our rooftop banquet hall in Bhabua, Kaimur.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-y border-[color:var(--hotel-line)] py-2 text-sm text-neutral-700">
              <span className="inline-flex items-center gap-2">
                <Users aria-hidden="true" size={17} className="text-amber-800" />
                <span className="font-medium text-neutral-900">50–250 guests</span>
              </span>
              <span>Rooftop event space</span>
            </div>

            <p className="mt-3 text-sm leading-5 text-neutral-600">
              Have a date in mind? Call us with your event date and guest count.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href="tel:06189223608"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                <Phone aria-hidden="true" size={16} />
                Call for Availability
              </a>
              <Link
                href="/rooms/rooftop-banquet-marriage-hall"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-neutral-800 transition-colors hover:text-amber-800"
              >
                View Venue Details
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>

          <figure className="relative order-first aspect-video overflow-hidden bg-[var(--hotel-inset)] lg:order-none lg:aspect-auto lg:min-h-[370px]">
            <Image
              src="/marriage-hall.jpg"
              alt="Example banquet setup with round tables and chandeliers"
              fill
              sizes="(min-width: 1440px) 740px, (min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute bottom-3 right-3 rounded-sm bg-black/75 px-2.5 py-1 text-[11px] text-white">
              Illustrative venue photo
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
