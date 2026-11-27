import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Clock, ShieldCheck, ArrowLeft, Eye, Shield, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Karkatgarh Waterfall Eco Tourism | Hotel in Bhabua",
  description:
    "Discover Karkatgarh Waterfall & Crocodile Sanctuary in Kaimur, 38 km from Hotel Kohinoor. Scenic viewpoints, adventure trail & Bhabua hotel base.",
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
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About Karkatgarh Eco Spot</h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Karkatgarh is a dramatic, wide horseshoe-shaped natural waterfall situated on the Karmanasa River amidst the rugged ridges of the Kaimur hill range. Recently developed by the Bihar Government as a prime eco-adventure tourism destination, it features pedestrian suspension bridges, viewpoint platforms, and boating facilities.
              </p>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                What makes Karkatgarh truly unique is that the tranquil pool beneath the falls forms an established natural sanctuary for freshwater mugger crocodiles (*Crocodylus palustris*), which can frequently be observed sunning themselves on river rocks during winter afternoons.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-sm bg-[#fcfbf9] border border-neutral-200/60">
                <Eye className="text-amber-600 mb-2" size={22} />
                <h4 className="text-sm font-medium text-neutral-900">Crocodile Spotting</h4>
                <p className="text-xs text-neutral-500 font-light mt-1">Designated safe viewing perches for watching wild crocodiles in nature.</p>
              </div>
              <div className="p-5 rounded-sm bg-[#fcfbf9] border border-neutral-200/60">
                <Compass className="text-amber-600 mb-2" size={22} />
                <h4 className="text-sm font-medium text-neutral-900">Suspension Bridge</h4>
                <p className="text-xs text-neutral-500 font-light mt-1">Adventure footbridge across the river offering breathtaking river views.</p>
              </div>
              <div className="p-5 rounded-sm bg-[#fcfbf9] border border-neutral-200/60">
                <Shield className="text-amber-600 mb-2" size={22} />
                <h4 className="text-sm font-medium text-neutral-900">Safe Eco-Zone</h4>
                <p className="text-xs text-neutral-500 font-light mt-1">Guarded fencing and marked pathways for safe family tourism.</p>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
              <h3 className="text-lg font-medium text-neutral-900">Tour & Transport Help</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                Hotel Kohinoor provides end-to-end taxi planning and route tips for visitors traveling to Karkatgarh.
              </p>

              <div className="mt-5 space-y-3 text-xs text-neutral-700">
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Professional Drivers Familiar with Hill Terrain</div>
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Flexible Day Return Schedules</div>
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
                  Inquire at Front Desk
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
