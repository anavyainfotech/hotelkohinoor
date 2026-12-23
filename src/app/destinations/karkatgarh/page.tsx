import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { DestinationDetailHeader } from "@/components/destination-detail-header";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations/karkatgarh" },
  title: "Karkatgarh Waterfall, Kaimur | Distance & Visitor Tips",
  description:
    "Plan a visit to Karkatgarh Waterfall on the Karamnasa River in Kaimur. Find viewing and safety tips and the approximate distance from Hotel Kohinoor in Bhabua.",
};

export default function KarkatgarhPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-poppins">
      <Navbar overHero />

      <DestinationDetailHeader
        image={"/karkatgarh-2.jpg"}
        imageAlt={"Karkatgarh Eco Waterfall & Crocodile Sanctuary"}
        category={"Eco-Adventure & Crocodile Habitat"}
        title={"Karkatgarh Waterfall"}
        intro={"Karkatgarh Waterfall is one of the most mesmerizing natural attractions in the Kaimur hills, situated on the Karmanasa River. Renowned for its scenic beauty and rugged landscape, it has become a top destination for nature lovers and eco-tourism enthusiasts visiting Bhabua."}
        details={[["Location","Kaimur Hills Border, Bihar"],["Distance from hotel","38 km from Hotel Kohinoor"],["Drive time","~50 mins drive"]]}
      />

      {/* Content */}
      <section className="mx-auto max-w-[1440px] px-4 pb-[clamp(2.5rem,5.5vw,6rem)] sm:px-6 lg:px-8 2xl:max-w-8xl">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
          <div className="min-w-0 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About Karkatgarh Waterfall</h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Apart from its panoramic waterfall views, the site is recognized as a natural habitat for mugger crocodiles. The lush forest cover, rocky formations, and serene pools create a perfect environment for bird-watching, nature photography, and peaceful day excursions away from the bustle of Bhabua city.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">Why Visit Karkatgarh?</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
                <li><strong>Scenic Beauty:</strong> Experience the wide cascading waterfall and dramatic landscape of the Karmanasa River.</li>
                <li><strong>Eco-Adventure:</strong> A great spot for those looking for outdoor activities, photography, and exploring Kaimur’s wildlife habitat.</li>
                <li><strong>Tranquil Escape:</strong> Perfect for picnic groups, families, and solo travelers wanting to reconnect with nature near Bhabua.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">Visitor Tips & Safety</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
                <li><strong>Wildlife Safety:</strong> As a known mugger crocodile habitat, visitors must stay on marked paths. Do not approach the riverbank or feed any wildlife.</li>
                <li><strong>Best Time to Visit:</strong> The post-monsoon period (August to February) offers the best water flow, pleasant weather, and lush green surroundings.</li>
                <li><strong>Plan Accordingly:</strong> Check road accessibility during extreme weather conditions and confirm travel plans before starting your journey from Bhabua.</li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="min-w-0 space-y-6">
            <div>
              <h3 className="text-lg font-medium text-neutral-900">Tour & Transport Help</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                Hotel Kohinoor is located roughly 38 km from Karkatgarh. Our reception desk is happy to help you with local taxi arrangements and itinerary planning.
              </p>

              <ul className="mt-4 list-disc pl-5 space-y-2 text-xs text-neutral-700">
                <li>Ask the reception about local cab bookings.</li>
                <li>Carry light snacks and water for your trip.</li>
                <li>Wear sturdy shoes, as some paths are rugged.</li>
              </ul>

              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/book"
                  className="w-full py-3 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-wider text-center hover:bg-neutral-800 transition-all"
                >
                  Book Stay at Kohinoor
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

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
          <div className="relative h-64 sm:h-80 w-full rounded-sm overflow-hidden shadow-sm">
            <Image src="/karkatgarh-2.jpg" alt="Karkatgarh Waterfall" fill className="object-cover" />
          </div>
          <div className="relative h-64 sm:h-80 w-full rounded-sm overflow-hidden shadow-sm">
            <Image src="/karkatgarh-3.jpg" alt="Karkatgarh Scenic View" fill className="object-cover" />
          </div>
          <div className="relative h-64 sm:h-80 w-full rounded-sm overflow-hidden shadow-sm">
            <Image src="/karkatgarh-4.jpg" alt="Waterfall Landscape" fill className="object-cover" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
