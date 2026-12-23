import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { DestinationDetailHeader } from "@/components/destination-detail-header";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations/mundeshwari-temple" },
  title: "Maa Mundeshwari Temple Guide & Where to Stay",
  keywords: ["hotel near Maa Mundeshwari Temple", "stay near Mundeshwari Mandir"],
  description:
    "Plan your visit to Maa Mundeshwari Temple in Kaimur. Explore its history and hilltop location, and find where to stay near Mundeshwari Mandir.",
};

const galleryItems = [
  {
    src: "/mundeshwari-temple.jpg",
    alt: "Maa Mundeshwari Temple on Pawra Hill",
    caption: "Maa Mundeshwari Temple",
  },
  {
    src: "/mundeshwari-wildlife-eco-park.jpg",
    alt: "Aerial view of the Wildlife Eco Park near Mundeshwari",
    caption: "Wildlife Eco Park",
  },
  {
    src: "/mundeshwari-chaturmukhi-shivling.jpg",
    alt: "Flower-adorned Chaturmukhi Shivling at Maa Mundeshwari Temple",
    caption: "Chaturmukhi Shivling",
  },
];

export default function MundeshwariPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-poppins">
      <Navbar overHero />

      <DestinationDetailHeader
        image={"/mundeshwari-temple.jpg"}
        imageAlt={"Maa Mundeshwari Devi Temple - Bhabua, Kaimur"}
        category={"Oldest Functional Temple in India (343 CE)"}
        title={"Maa Mundeshwari Temple"}
        intro={"Maa Mundeshwari Temple stands on Pawra Hill near Bhagwanpur in Kaimur, Bihar. Follow Mundeshwari Temple Road to the shrine area. Bihar Tourism describes the shrine as one of the oldest-known functional temples in India."}
        details={[["Location","Pawra Hill, Bhagwanpur, Kaimur"],["Distance from hotel","12 km from Hotel Kohinoor"],["Drive time","~25 mins drive"]]}
      />

      {/* Details & Guide */}
      <section className="mx-auto max-w-[1440px] px-4 pb-[clamp(2.5rem,5.5vw,6rem)] sm:px-6 lg:px-8 2xl:max-w-8xl">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
          <div className="min-w-0 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About Maa Mundeshwari Temple in Kaimur</h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                The temple is dedicated to Goddess Mundeshwari and Lord Shiva. Visitors come to see its stone architecture, octagonal layout and the four-faced Shivling. The hilltop setting also gives the temple a peaceful atmosphere above the surrounding countryside.
              </p>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                The temple is about 12 km from Hotel Kohinoor in Bhabua. See our <Link href="/blog/guide-maa-mundeshwari-temple-darshan" className="underline underline-offset-2">Maa Mundeshwari Temple darshan guide</Link> for planning your visit. If you are staying overnight, compare <Link href="/rooms" className="underline underline-offset-2">rooms in Bhabua</Link> for your group.
              </p>
            </div>

            {/* Special Ritual */}
            <div>
              <h3 className="text-lg font-medium text-neutral-900">The Unique Satvik Bali (Bloodless Sacrifice)</h3>
              <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                The temple is known for a local Satvik Bali tradition, described as a bloodless offering. Rituals and visitor arrangements may change, so ask temple staff for current guidance and follow local customs during your visit.
              </p>
            </div>

            {/* Visitor Tips */}
            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">Visitor Tips</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
                <li>Visit during daylight and check locally for current darshan and aarti timings.</li>
                <li>October to March is usually more comfortable for the hill visit. Navratri can be busy.</li>
                <li>Wear comfortable shoes and follow the temple’s instructions at the site.</li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar: Route & Hotel Kohinoor Assistance */}
          <div className="min-w-0 space-y-6">
            <div>
              <h3 className="text-lg font-medium text-neutral-900">Where to Stay Near Mundeshwari Mandir</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                If you are looking for a hotel near Maa Mundeshwari Temple, Hotel Kohinoor is in Bhabua, around 12 km from the temple. Ask the front desk about local transport for your visit.
              </p>

              <ul className="mt-4 list-disc pl-5 space-y-2 text-xs text-neutral-700">
                <li>Ask about taxi or auto options at the desk.</li>
                <li>Check meal options and timings with the hotel team.</li>
                <li>Allow extra travel time during festivals and busy days.</li>
              </ul>

              <div className="mt-5 flex flex-col gap-2.5">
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

      <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="mb-6">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Photo Gallery
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mt-1">
            Maa Mundeshwari Temple & Wildlife Eco Park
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
