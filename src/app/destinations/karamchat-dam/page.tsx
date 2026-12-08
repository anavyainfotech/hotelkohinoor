import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Clock, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations/karamchat-dam" },
  title: "Karamchat Dam, Kaimur | Distance & Travel Tips",
  description:
    "Karamchat Dam, also called Durgavati Reservoir, is about 26 km from Hotel Kohinoor in Bhabua. See reservoir views, road travel tips and nearby Telhar Kund.",
};

const galleryItems = [
  {
    src: "/karamchat-dam-reservoir-view.png",
    alt: "Durgavati Reservoir and the green hill at Karamchat Dam",
    caption: "Karamchat Dam & Reservoir",
  },
  {
    src: "/karamchat-dam-cliff-reservoir.png",
    alt: "Rocky cliffs beside the water at Karamchat Dam",
    caption: "Reservoir Cliffs",
  },
  {
    src: "/karamchat-dam-rocky-hill.png",
    alt: "Rocky hill rising above the Durgavati Reservoir",
    caption: "Kaimur Hills & Water",
  },
];

export default function KaramchatDamPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[55vh] sm:h-[60vh] flex items-end pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden pt-10">
        <Image
          src="/karamchat-dam.jpg"
          alt="Karamchat Dam & Durgavati Reservoir - Kaimur"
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
            Serene Reservoir & Eco-Lake
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white mt-1">
            Karamchat Dam (Durgavati Reservoir)
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-neutral-200 font-light">
            <span className="flex items-center gap-1"><MapPin size={14} className="text-amber-400" /> Durgavati River Valley, Kaimur</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Navigation size={14} className="text-amber-400" /> 26 km from Hotel Kohinoor</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={14} className="text-amber-400" /> ~35 mins drive</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About Karamchat Dam in Kaimur</h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Karamchat Dam, also called the Durgavati Reservoir, is a large water body in Kaimur district. The reservoir sits among the hills and open countryside, making it a quiet stop for visitors exploring places to visit near Bhabua.
              </p>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Many people visit for the open views, fresh air and changing colours around sunrise or sunset. Karamchat Dam is about 26 km from Hotel Kohinoor in Bhabua. If time and road conditions allow, pair the reservoir with nearby <Link href="/destinations/telhar-kund" className="underline underline-offset-2">Telhar Kund Waterfall</Link>.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">Why Visit Karamchat Dam?</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
                <li>Take in views of the Durgavati Reservoir and surrounding Kaimur hills.</li>
                <li>Visit in the cooler hours of the morning or near sunset for softer light.</li>
                <li>Enjoy a quiet break outdoors and take your litter back with you.</li>
                <li>Stay in marked public areas and keep a safe distance from the water’s edge.</li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-lg font-medium text-neutral-900">Excursion Assistance</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                Karamchat Dam is about 26 km from Hotel Kohinoor, Bhabua. It can be planned as a short day trip; travel time depends on road and traffic conditions.
              </p>

              <ul className="mt-4 list-disc pl-5 space-y-2 text-xs text-neutral-700">
                <li>Ask the hotel team about local transport options.</li>
                <li>Check access and weather before leaving.</li>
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
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="mb-6">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Photo Gallery
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mt-1">
            Karamchat Dam & Durgavati Reservoir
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
