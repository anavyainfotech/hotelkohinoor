import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Clock, Compass, PhoneCall, ArrowLeft, Calendar, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Maa Mundeshwari Temple Guide | Hotel in Bhabua",
  description:
    "Complete pilgrimage guide to Maa Mundeshwari Temple (343 CE), Pawra Hill. Just 12 km from Hotel Kohinoor, Bhabua. Taxi assistance & AC stay.",
};

export default function MundeshwariPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[55vh] sm:h-[60vh] flex items-end pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden pt-10">
        <Image
          src="/mundeshwari.jpg"
          alt="Maa Mundeshwari Devi Temple - Bhabua, Kaimur"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

        <div className="relative z-10 max-w-[1440px] 2xl:max-w-8xl mx-auto w-full">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white mb-3 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Destinations</span>
          </Link>
          <span className="block text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold">
            Oldest Functional Temple in India (343 CE)
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white mt-1">
            Maa Mundeshwari Temple
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-neutral-200 font-light">
            <span className="flex items-center gap-1"><MapPin size={14} className="text-amber-400" /> Pawra Hill, Bhagwanpur, Kaimur</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Navigation size={14} className="text-amber-400" /> 12 km from Hotel Kohinoor</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={14} className="text-amber-400" /> ~25 mins drive</span>
          </div>
        </div>
      </section>

      {/* Details & Guide */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">Historical & Spiritual Significance</h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Erected at an elevation of roughly 600 feet on the summit of Pawra Hill, the Maa Mundeshwari Temple is officially acknowledged by the Archaeological Survey of India (ASI) as the oldest functional temple in the Indian subcontinent, with verified inscriptions dating back to 343 CE during the Gupta dynasty.
              </p>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Dedicated to Goddess Shakti (Mundeshwari) and Lord Shiva (represented by a rare Chaturmukhi / Four-faced Shivling), the temple was masterfully crafted in Nagara-style stone architecture with an extremely rare octagonal plan.
              </p>
            </div>

            {/* Special Ritual */}
            <div className="p-6 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
              <h3 className="text-lg font-medium text-neutral-900">The Unique Satvik Bali (Bloodless Sacrifice)</h3>
              <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                One of the most remarkable rituals observed here is the bloodless offering of goats (*Satvik Bali*). The priest chants sacred mantras and sprinkles Akshat (consecrated rice) on the goat, which immediately falls unconscious before the Goddess. Moments later, water is sprinkled, reviving the goat unharmed, which is then set free.
              </p>
            </div>

            {/* Visitor Tips */}
            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-4">Traveler & Pilgrim Guidelines</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-sm border border-neutral-200/60 bg-neutral-50/50">
                  <h4 className="text-sm font-medium text-neutral-900">Darshan Timings</h4>
                  <p className="text-xs text-neutral-500 font-light mt-1">Open 6:00 AM to 7:00 PM daily. Aarti is performed at sunrise and sunset.</p>
                </div>
                <div className="p-4 rounded-sm border border-neutral-200/60 bg-neutral-50/50">
                  <h4 className="text-sm font-medium text-neutral-900">Best Time to Visit</h4>
                  <p className="text-xs text-neutral-500 font-light mt-1">October to March (pleasant hill breeze) and during Chaitra / Sharad Navratri.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Route & Hotel Kohinoor Assistance */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
              <h3 className="text-lg font-medium text-neutral-900">Stay & Visit Assistance</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                Hotel Kohinoor is one of the closest and most convenient places to stay for devotees visiting Maa Mundeshwari Temple.
              </p>

              <div className="mt-5 space-y-3 text-xs text-neutral-700">
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Direct Taxi & Auto Booking at Desk</div>
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Morning Darshan Wakeup Calls</div>
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Pure Homestyle Vegetarian Food</div>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-col gap-2.5">
                <Link
                  href="/rooms"
                  className="w-full py-3 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-wider text-center hover:bg-neutral-800 transition-all"
                >
                  Book Room for Temple Visit
                </Link>
                <Link
                  href="/contact"
                  className="w-full py-2.5 rounded-full border border-neutral-300 text-xs font-semibold uppercase tracking-wider text-center text-neutral-800 hover:bg-neutral-100 transition-all"
                >
                  Contact Desk for Taxi
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
