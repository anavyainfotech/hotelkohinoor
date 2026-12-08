import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations/shergarh-fort" },
  title: "Shergarh Fort in Bihar | Travel Guide",
  description:
    "Explore Shergarh Fort in Bihar through photos of its stone ruins and waterside setting. Find simple tips to plan your visit.",
};

const galleryItems = [
  {
    src: "/shergarh-fort-hilltop.png",
    alt: "Stone ruins and fort walls at Shergarh Fort",
    caption: "Fort Walls",
  },
  {
    src: "/shergarh-fort-ruins.png",
    alt: "Ruined stone structures at Shergarh Fort",
    caption: "Stone Ruins",
  },
  {
    src: "/shergarh-fort-reservoir.png",
    alt: "Shergarh Fort walls beside the water",
    caption: "Fort by the Water",
  },
];

export default function ShergarhFortPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      <section className="relative h-[55vh] sm:h-[60vh] flex items-end pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden pt-10">
        <Image
          src="/shergarh-fort-reservoir.png"
          alt="Shergarh Fort walls beside the water"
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
            Historic Fort
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white mt-1">
            Shergarh Fort
          </h1>
          <div className="flex items-center gap-1.5 mt-3 text-xs sm:text-sm text-neutral-200 font-light">
            <MapPin size={14} className="text-amber-400" />
            <span>Bihar, India</span>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="max-w-3xl space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">
              About Shergarh Fort
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
              Shergarh Fort is a historic site known for its stone walls and ruined structures. Set beside the water and surrounded by green hills, it offers a distinctive landscape for visitors interested in heritage and photography.
            </p>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
              These photos show the fort from several angles, including its hilltop ruins and waterside walls. Check local route and access conditions before planning your visit.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium text-neutral-900 mb-3">
              Visitor Tips
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
              <li>Wear comfortable shoes for walking on uneven stone and ground.</li>
              <li>Keep a safe distance from the water and avoid climbing damaged structures.</li>
              <li>Follow local signs and take your litter with you.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="mb-6">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Photo Gallery
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mt-1">
            Shergarh Fort & Its Surroundings
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {galleryItems.map((item) => (
            <figure key={item.src}>
              <div className="relative aspect-[4/3] xl:aspect-auto xl:h-72 overflow-hidden rounded-sm">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm text-neutral-600">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
