import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Clock, Compass, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Tourist Places near Bhabua Kaimur | Hotel Kohinoor",
  description:
    "Explore top attractions near Bhabua: Maa Mundeshwari Temple (12km), Telhar Kund Waterfall, Karamchat Dam & Karkatgarh Eco Sanctuary in Kaimur.",
};

const allDestinations = [
  {
    title: "Maa Mundeshwari Temple",
    category: "Spiritual Heritage",
    distance: "12 km from Hotel",
    driveTime: "25 mins",
    image: "/mundeshwari.jpg",
    href: "/destinations/mundeshwari-temple",
    description:
      "Recognized as one of the oldest functional stone temples in India, dating back to 343 CE (Gupta era). Located atop the Pawra Hill, the temple features an unusual octagonal structure and famous non-violent satvik sacrifice traditions.",
    tip: "Best to visit in morning hours or during Navratri festival.",
  },
  {
    title: "Telhar Kund Waterfall",
    category: "Scenic Nature & Waterfalls",
    distance: "32 km from Hotel",
    driveTime: "45 mins",
    image: "/telhar-kund.jpg",
    href: "/destinations/telhar-kund",
    description:
      "A majestic 80-meter waterfall roaring down the Kaimur Plateau into a natural spring pool. Surrounded by lush forest canopy, it is one of Bihar's most pristine eco-tourism destinations.",
    tip: "Post-monsoon and winters (Oct - Feb) are peak viewing months.",
  },
  {
    title: "Karamchat Dam (Durgavati Reservoir)",
    category: "Lakes & Eco-Tourism",
    distance: "26 km from Hotel",
    driveTime: "35 mins",
    image: "/karamchat-dam.jpg",
    href: "/destinations/karamchat-dam",
    description:
      "A massive engineering wonder and serene reservoir framed by the rolling Vindhyan hills. Ideal for tranquil lake views, sunrise photography, and peaceful nature walks.",
    tip: "Excellent evening picnic spot for families.",
  },
  {
    title: "Karkatgarh Eco Waterfall",
    category: "Adventure & Wildlife",
    distance: "38 km from Hotel",
    driveTime: "50 mins",
    image: "/karkatgarh.jpg",
    href: "/destinations/karkatgarh",
    description:
      "A wide natural cascade situated within the Kaimur hills, known as a natural crocodile sanctuary and tranquil eco-tourism hotspot developed by the government.",
    tip: "Bring binoculars for birdwatching and scenic viewpoints.",
  },
  {
    title: "Harsu Brahm Dham, Chainpur",
    category: "Pilgrimage",
    distance: "11 km from Hotel",
    driveTime: "20 mins",
    image: "/gallery-5.jpg",
    href: "/contact",
    description:
      "A revered historic local spiritual shrine situated in Chainpur near Bhabua, drawing thousands of devotees seeking blessings and peace.",
    tip: "Very easily reachable via the Chainpur main road directly from Hotel Kohinoor.",
  },
  {
    title: "Bakhtiyar Khan’s Tomb & Fort",
    category: "Historical Architecture",
    distance: "14 km from Hotel",
    driveTime: "25 mins",
    image: "/gallery-1.jpg",
    href: "/contact",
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
      <section className="pt-10 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto border-b border-neutral-100">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
          Explore Kaimur
        </span>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-neutral-900 mt-2">
          Popular Attractions & Day Trips
        </h1>
        <p className="mt-3 text-base text-neutral-500 font-light max-w-2xl leading-relaxed">
          From ancient 4th-century shrines to roaring waterfalls and serene lakes, discover the finest heritage and natural treasures surrounding Bhabua.
        </p>
      </section>

      {/* Destinations Detailed List */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {allDestinations.map((dest) => (
            <div
              key={dest.title}
              className="rounded-sm overflow-hidden bg-[#fcfbf9] border border-neutral-200/80 transition-all flex flex-col justify-between"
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
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-sm text-neutral-900 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                    <Navigation size={13} className="text-amber-600" />
                    <span>{dest.distance}</span>
                  </div>
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <Link href={dest.href} className="hover:text-amber-700 transition-colors">
                      <h3 className="text-2xl font-medium text-neutral-900">{dest.title}</h3>
                    </Link>
                    <span className="text-xs text-neutral-500 flex items-center gap-1 font-light">
                      <Clock size={13} />
                      {dest.driveTime}
                    </span>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    {dest.description}
                  </p>

                  <div className="mt-4 p-3 rounded-sm bg-neutral-100/70 border border-neutral-200/50 text-xs text-neutral-600 font-light flex items-start gap-2">
                    <Compass size={15} className="text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Traveler Note:</strong> {dest.tip}</span>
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
