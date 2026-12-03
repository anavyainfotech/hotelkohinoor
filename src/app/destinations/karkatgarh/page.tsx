import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Clock, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Karkatgarh Waterfall, Kaimur | Visitor Guide",
  description:
    "Plan a visit to Karkatgarh Waterfall in Kaimur, near Bhabua. Read route and safety tips for this waterfall and wildlife habitat.",
};

export default function KarkatgarhPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[55vh] sm:h-[60vh] flex items-end pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden pt-10">
        <Image
          src="/karkatgarh.jpg"
          alt="Karkatgarh Eco Waterfall & Crocodile Sanctuary"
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
            Eco-Adventure & Crocodile Habitat
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white mt-1">
            Karkatgarh Waterfall
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-neutral-200 font-light">
            <span className="flex items-center gap-1"><MapPin size={14} className="text-amber-400" /> Kaimur Hills Border, Bihar</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Navigation size={14} className="text-amber-400" /> 38 km from Hotel Kohinoor</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={14} className="text-amber-400" /> ~50 mins drive</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About Karkatgarh Waterfall in Kaimur</h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Karkatgarh Waterfall is on the Karmanasa River in the Kaimur hills. The wide falls and rocky river setting make it a popular nature attraction near Bhabua. Visitors come for the views, fresh air and time outdoors.
              </p>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                The river pool is also known as a habitat for mugger crocodiles. Wildlife sightings are never guaranteed, so enjoy the area from a safe distance and do not approach or feed animals. Karkatgarh is about 38 km from Hotel Kohinoor in Bhabua.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">Visitor Highlights & Safety</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
                <li>Enjoy views of the waterfall and Kaimur hill landscape from marked public areas.</li>
                <li>Stay on designated paths and follow site instructions near the river.</li>
                <li>Keep well away from crocodiles and other wildlife. Never feed or approach them.</li>
                <li>Check local access and weather conditions before travelling from Bhabua.</li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-lg font-medium text-neutral-900">Tour & Transport Help</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                Hotel Kohinoor in Bhabua is about 38 km from Karkatgarh Waterfall. Ask the front desk about local taxi options and allow extra time for the journey.
              </p>

              <ul className="mt-4 list-disc pl-5 space-y-2 text-xs text-neutral-700">
                <li>Confirm your return transport before starting the trip.</li>
                <li>Carry water and wear comfortable shoes for outdoor areas.</li>
              </ul>

              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/rooms"
                  className="w-full py-3 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-wider text-center hover:bg-neutral-800 transition-all"
                >
                  Book Stay at Kohinoor
                </Link>
                <Link
                  href="/contact"
                  className="w-full py-2.5 rounded-full border border-neutral-300 text-xs font-semibold uppercase tracking-wider text-center text-neutral-800 hover:bg-neutral-100 transition-all"
                >
                  Inquire at Front Desk
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* New Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
          <div className="relative h-64 sm:h-80 w-full rounded-sm overflow-hidden shadow-sm">
            <Image src="/karkatgarh-2.jpg" alt="Karkatgarh Waterfall View" fill className="object-cover" />
          </div>
          <div className="relative h-64 sm:h-80 w-full rounded-sm overflow-hidden shadow-sm">
            <Image src="/karkatgarh-3.jpg" alt="Karkatgarh Bridge" fill className="object-cover" />
          </div>
          <div className="relative h-64 sm:h-80 w-full rounded-sm overflow-hidden shadow-sm">
            <Image src="/karkatgarh-4.jpg" alt="Karkatgarh Viewpoint" fill className="object-cover" />
          </div>
          <div className="relative h-64 sm:h-80 w-full rounded-sm overflow-hidden shadow-sm">
            <Image src="/karkatgarh-.jpg" alt="Karkatgarh Landscape" fill className="object-cover" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
