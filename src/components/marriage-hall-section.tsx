import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";

export function MarriageHallSection() {
  return (
    <section aria-labelledby="wedding-venue-title">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12">
          <figure className="relative aspect-[16/10] overflow-hidden rounded-sm bg-[var(--hotel-inset)] lg:aspect-auto lg:min-h-[440px]">
            <Image
              src="/marriage-hall.jpg"
              alt="Example banquet setup with round tables and chandeliers"
              fill
              sizes="(min-width: 1440px) 720px, (min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute bottom-3 right-3 rounded-sm bg-black/75 px-2.5 py-1 text-[11px] text-white">
              Illustrative venue photo
            </figcaption>
          </figure>

          <div className="flex flex-col justify-center">
            <h2 id="wedding-venue-title" className="max-w-xl text-3xl text-brand">
              Rooftop Banquet Hall in Bhabua
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Celebrate with family and friends at Hotel Kohinoor&apos;s rooftop banquet hall on Chainpur Road. The venue is available for weddings, receptions and private family gatherings.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Share your preferred event date and estimated guest count with our team. We can check availability and help you compare seating layouts and event packages.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="tel:06189223608"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                <Phone aria-hidden="true" size={16} />
                Call for Availability
              </a>
              <Link
                href="/rooms/rooftop-banquet-marriage-hall"
                className="inline-flex min-h-11 items-center text-sm font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand-hover"
              >
                View Venue Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
