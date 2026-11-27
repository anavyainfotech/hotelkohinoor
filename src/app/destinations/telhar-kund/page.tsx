import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Clock, ShieldCheck, ArrowLeft, Camera, Trees, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Telhar Kund Waterfall Guide | Hotel near Waterfall",
  description:
    "Visit Telhar Kund Waterfall in Kaimur, 32 km from Hotel Kohinoor Bhabua. 80-meter cascade, route details, visit timings & comfortable stay tips.",
};

export default function TelharKundPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[55vh] sm:h-[60vh] flex items-end pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden pt-10">
        <Image
          src="/telhar-kund.jpg"
          alt="Telhar Kund Waterfall - Kaimur, Bihar"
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
            Nature & Eco-Tourism Wonder
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white mt-1">
            Telhar Kund Waterfall
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-neutral-200 font-light">
            <span className="flex items-center gap-1"><MapPin size={14} className="text-amber-400" /> Bhabua-Adhaura Road, Kaimur</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Navigation size={14} className="text-amber-400" /> 32 km from Hotel Kohinoor</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={14} className="text-amber-400" /> ~45 mins scenic drive</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About the Majestic Cascade</h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Tucked into the lush green depths of the Kaimur hills along the Bhabua-Adhaura route, Telhar Kund is an awe-inspiring natural waterfall plunging from a height of approximately 80 meters (over 260 feet) into a crystal-clear spring reservoir below.
              </p>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Fed by natural hill tributaries close to the origins of the sacred Durgavati River, the waterfall creates a constant, soothing mist and thunderous cascade. The forest canopy surrounding the gorge is part of the Kaimur Wildlife Sanctuary, home to diverse birds, orchids, and wildlife.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-sm bg-[#fcfbf9] border border-neutral-200/60">
                <Camera className="text-amber-600 mb-2" size={22} />
                <h4 className="text-sm font-medium text-neutral-900">Scenic Viewpoint</h4>
                <p className="text-xs text-neutral-500 font-light mt-1">Panoramic photo deck offering breathtaking gorge views.</p>
              </div>
              <div className="p-5 rounded-sm bg-[#fcfbf9] border border-neutral-200/60">
                <Trees className="text-amber-600 mb-2" size={22} />
                <h4 className="text-sm font-medium text-neutral-900">Forest Picnic</h4>
                <p className="text-xs text-neutral-500 font-light mt-1">Shaded green surroundings perfect for calm family outings.</p>
              </div>
              <div className="p-5 rounded-sm bg-[#fcfbf9] border border-neutral-200/60">
                <AlertCircle className="text-amber-600 mb-2" size={22} />
                <h4 className="text-sm font-medium text-neutral-900">Travel Advice</h4>
                <p className="text-xs text-neutral-500 font-light mt-1">Wear comfortable trekking shoes. Avoid slippery rocks near the edge.</p>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
              <h3 className="text-lg font-medium text-neutral-900">Plan Your Day Trip</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                Hotel Kohinoor at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101 serves as the primary base for travelers heading to Telhar Kund and Adhaura plateau.
              </p>

              <div className="mt-5 space-y-3 text-xs text-neutral-700">
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Packed Picnic Lunches on Request</div>
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Experienced Local Hill Drivers</div>
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Combined Telhar + Mundeshwari Tour</div>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-col gap-2.5">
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
                  Arrange Waterfall Taxi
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
