import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { Navigation, Clock, Compass, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations" },
  title: "Places to Visit in Kaimur | Bhabua Travel Guide",
  description:
    "Explore places to visit near Bhabua, including Maa Mundeshwari Temple, Telhar Kund Waterfall, Karkatgarh, Karamchat Dam and Shergarh Fort.",
};

const allDestinations = [
  {
    title: "Maa Mundeshwari Temple",
    category: "Spiritual Heritage",
    distance: "12 km from Hotel",
    driveTime: "25 mins",
    image: "/mundeshwari-temple.jpg",
    href: "/destinations/mundeshwari-temple",
    description:
      "A well-known pilgrimage place near Bhabua, set on Pawra Hill. Visitors come to see its historic stone temple, octagonal layout and four-faced Shivling.",
    tip: "Visit during daylight and check current darshan timings locally.",
  },
  {
    title: "Telhar Kund Waterfall",
    category: "Scenic Nature & Waterfalls",
    distance: "32 km from Hotel",
    driveTime: "45 mins",
    image: "/telhar-kund-waterfall-hero.png",
    href: "/destinations/telhar-kund",
    description:
      "A scenic waterfall on the Bhabua–Adhaura route, surrounded by the hills and forest landscape of Kaimur. Water flow and views change with the season.",
    tip: "Check road and weather conditions; wet rocks can be slippery.",
  },
  {
    title: "Karamchat Dam (Durgavati Reservoir)",
    category: "Lakes & Eco-Tourism",
    distance: "26 km from Hotel",
    driveTime: "35 mins",
    image: "/karamchat-dam.jpg",
    href: "/destinations/karamchat-dam",
    description:
      "The Durgavati Reservoir is a peaceful place to enjoy open water and views of the Kaimur hills, around 26 km from Bhabua.",
    tip: "Morning and evening offer cooler weather and softer light.",
  },
  {
    title: "Karkatgarh Eco Waterfall",
    category: "Adventure & Wildlife",
    distance: "38 km from Hotel",
    driveTime: "50 mins",
    image: "/karkatgarh-2.jpg",
    href: "/destinations/karkatgarh",
    description:
      "A wide waterfall on the Karmanasa River, known for its rocky scenery and nearby mugger crocodile habitat. Wildlife sightings are not guaranteed.",
    tip: "Stay on marked paths and keep a safe distance from wildlife.",
  },
  {
    title: "Shergarh Fort",
    category: "Historic Fort",
    distance: "",
    driveTime: "",
    image: "/shergarh-fort-reservoir.png",
    href: "/destinations/shergarh-fort",
    description:
      "A historic fort with stone ruins and a striking setting beside the water. Explore its different views in the Shergarh Fort photo gallery.",
    tip: "Check local route and access conditions before setting out.",
  },
  {
    title: "Bakhtiyar Khan’s Tomb & Fort",
    category: "Historical Architecture",
    distance: "14 km from Hotel",
    driveTime: "25 mins",
    image: "/bakhtiyar-1.jpg",
    href: "/destinations/bakhtiyar-khan-tomb",
    description:
      "An impressive medieval Indo-Islamic domed mausoleum reflecting Sur-dynasty architectural traditions, situated in the heritage town of Chainpur.",
    tip: "A must-see for history lovers and photography enthusiasts.",
  },
];

export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Header */}
      <section className="pt-10 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
          Explore Kaimur
        </span>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-neutral-900 mt-2">
          Places to Visit in Kaimur
        </h1>
        <p className="mt-3 text-base text-neutral-500 font-light max-w-2xl leading-relaxed">
          Looking for places to visit in Kaimur or tourist attractions near Bhabua? Explore local temples, waterfalls, a reservoir, a historic fort and nature spots, with travel notes to help plan a day trip.
        </p>
      </section>

      {/* Destinations Detailed List */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allDestinations.map((dest) => (
            <div
              key={dest.title}
              className="rounded-sm overflow-hidden transition-all flex flex-col justify-between"
            >
              <div>
                <Link href={dest.href} className="block relative h-64 sm:h-72 w-full overflow-hidden group">
                  <Image
                    src={dest.image}
                    alt={dest.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-sm text-white text-xs font-medium">
                    {dest.category}
                  </div>
                  {dest.distance && (
                    <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-sm text-neutral-900 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                      <Navigation size={13} className="text-amber-600" />
                      <span>{dest.distance}</span>
                    </div>
                  )}
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <Link href={dest.href} className="hover:text-amber-700 transition-colors">
                      <h3 className="text-2xl font-medium text-neutral-900">{dest.title}</h3>
                    </Link>
                    {dest.driveTime && (
                      <span className="text-xs text-neutral-500 flex items-center gap-1 font-light">
                        <Clock size={13} />
                        {dest.driveTime}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    {dest.description}
                  </p>

                  <div className="mt-4 text-xs text-neutral-600 font-light flex items-start gap-2">
                    <Compass size={15} className="text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Traveler tip:</strong> {dest.tip}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href={dest.href}
                  className="w-full py-2.5 rounded-full bg-black text-white hover:bg-neutral-800 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>Explore Guide</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/contact"
                  className="w-full py-2.5 rounded-full border border-neutral-300 hover:border-black flex items-center justify-center text-xs font-semibold uppercase tracking-wider text-neutral-900 hover:bg-neutral-100 transition-all text-center"
                >
                  Taxi Booking
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
