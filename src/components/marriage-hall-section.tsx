import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Users } from "lucide-react";

export function MarriageHallSection() {
  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-sm border border-neutral-200">
          <div className="relative min-h-64 sm:min-h-80 lg:min-h-[440px]">
            <Image
              src="/marriage-hall.jpg"
              alt="Decorated banquet hall set up for a wedding reception"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-black/60 px-2.5 py-1 text-[10px] text-white">
              Venue photo for illustration
            </span>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-800">
              Weddings • Receptions • Celebrations
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
              Celebrate your special day at Kohinoor
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-600">
              Host weddings, receptions, family celebrations, and gatherings in our rooftop event hall.
              Share your event date and guest count with our team to discuss availability and arrangements.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-neutral-800">
              <Users size={17} className="text-amber-800" />
              <span>Event space for 50–250 guests</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="tel:06189223608"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
              >
                <Phone size={16} />
                Call to Enquire
              </a>
              <Link
                href="/rooms/rooftop-banquet-marriage-hall"
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-neutral-800 hover:text-amber-800"
              >
                View Event Hall
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
