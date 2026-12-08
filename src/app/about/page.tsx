import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, HeartHandshake, MapPin, Award, Users, Star } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Hotel Kohinoor Bhabua | Location & Facilities",
  description:
    "Find Hotel Kohinoor at Jai Prakash Chowk on Chainpur Road in Bhabua, Kaimur. Learn about our rooms, in-house dining, parking and front desk.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Header */}
      <section className="pt-10 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto border-b border-neutral-100">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
          Our Heritage
        </span>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-neutral-900 mt-2">
          About Hotel Kohinoor
        </h1>
        <p className="mt-3 text-base text-neutral-500 font-light max-w-2xl leading-relaxed">
          The pride of Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua — blending warm Bihar hospitality with modern comforts and genuine care for every traveler.
        </p>
      </section>

      {/* Story & Vision */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative h-[420px] sm:h-[480px] w-full rounded-sm overflow-hidden shadow-sm">
            <Image
              src="/hotel-reception.jpg"
              alt="Hotel Kohinoor Reception & Staff"
              fill
              className="object-cover object-[50%_20%]"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="text-3xl font-medium text-neutral-900 leading-tight">
              A Legacy of Trust and Warmth in Bhabua
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
              Situated strategically at Jai Prakash Chowk, Ward No. 4, Chainpur Road, Hotel Kohinoor was established with a singular vision: to give pilgrims, business visitors, and families arriving in Kaimur a clean, trustworthy, and peaceful sanctuary.
            </p>
            <p className="mt-3 text-sm text-neutral-500 font-light leading-relaxed">
              Whether you are undertaking the sacred journey to the revered Maa Mundeshwari Temple or exploring the serene Kaimur plateau waterfalls, our courteous team is committed to making your stay seamless with 24-hour service, full power generator backup, and homestyle dining.
            </p>

            {/* Core Values Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-neutral-100">
              <div className="p-4 rounded-sm bg-[#fcfbf9] border border-neutral-200/60">
                <HeartHandshake className="text-amber-600 mb-2" size={24} />
                <h4 className="text-sm font-medium text-neutral-900">Atithi Devo Bhava</h4>
                <p className="text-xs text-neutral-500 mt-1 font-light">Honoring every guest with heartfelt attention and genuine courtesy.</p>
              </div>
              <div className="p-4 rounded-sm bg-[#fcfbf9] border border-neutral-200/60">
                <ShieldCheck className="text-amber-600 mb-2" size={24} />
                <h4 className="text-sm font-medium text-neutral-900">Hygiene & Safety</h4>
                <p className="text-xs text-neutral-500 mt-1 font-light">Sanitized rooms, safe parking, and dedicated 24-hour front desk care.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Location Advantage */}
        <div className="mt-16 p-8 sm:p-10 rounded-sm bg-neutral-950 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">Central Hub</span>
            <h3 className="text-2xl sm:text-3xl font-medium mt-1">Conveniently Located at Jai Prakash Chowk</h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-2 max-w-xl">
              Just 3 km from the Bhabua Bus Stand, with direct taxi and auto connectivity to Bhabua Road (Mohania) Railway Station and Maa Mundeshwari Temple.
            </p>
            <p className="text-xs text-neutral-400 font-light mt-2">
              Recognized among the best hotels in Bhabua Kaimur for clean budget AC rooms, prompt room service, and secure vehicle parking on Chainpur Road.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-8 py-3.5 rounded-full bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all whitespace-nowrap"
          >
            Visit Us
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
