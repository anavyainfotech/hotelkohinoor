import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { DestinationDetailHeader } from "@/components/destination-detail-header";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations/bakhtiyar-khan-tomb" },
  title: "Bakhtiyar Khan’s Tomb, Chainpur | Historical Guide",
  description: "Explore the medieval Indo-Islamic architecture of Bakhtiyar Khan’s Tomb in Chainpur, Bhabua.",
};

export default function BakhtiyarKhanPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-poppins">
      <Navbar overHero />

      <DestinationDetailHeader
        image={"/bakhtiyar-1.jpg"}
        imageAlt={"Bakhtiyar Khan's Tomb"}
        category={"Historical Architecture"}
        title={"Bakhtiyar Khan’s Tomb"}
        intro={"Located in Chainpur, the Tomb of Bakhtiyar Khan is a fine example of Sur-dynasty era Indo-Islamic architecture. This medieval mausoleum features a striking octagonal design and a large central dome, reflecting the craftsmanship of the period."}
        details={[["Location","Chainpur, Bihar"],["Distance from hotel","14 km from Hotel Kohinoor"],["Drive time","~25 mins drive"]]}
      />

      {/* Content */}
      <section className="mx-auto max-w-[1440px] px-4 pb-[clamp(2.5rem,5.5vw,6rem)] sm:px-6 lg:px-8 2xl:max-w-8xl">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
          <div className="min-w-0 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About Bakhtiyar Khan’s Tomb</h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                It stands as a testament to the region's rich historical narrative. The structure is well-preserved, making it a favorite for history buffs, architecture students, and photographers visiting the Bhabua/Chainpur area.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">Historical Significance</h3>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                The Bakhtiyar Khan Tomb is one of the most significant monuments in Kaimur, reflecting the architectural grandeur of the Suri dynasty. The site provides a unique glimpse into the medieval history of Chainpur and the broader Bihar region.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">Visitor Highlights</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
                <li><strong>Architectural Marvel:</strong> Admire the fine craftsmanship, intricate carvings, and the imposing central dome.</li>
                <li><strong>Historical Insights:</strong> Learn about the local legends and historical chronicles linked to Bakhtiyar Khan.</li>
                <li><strong>Photography:</strong> The site’s peaceful surroundings and ancient structure offer excellent opportunities for history and nature photography.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">Traveler Tips</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
                <li><strong>Best Time:</strong> Visit during the winter months (October to March) for pleasant weather and comfortable site exploration.</li>
                <li><strong>Cultural Respect:</strong> As a site of historical importance, ensure you maintain decorum and follow any local guidelines provided at the location.</li>
                <li><strong>Combine Your Trip:</strong> Chainpur is rich in heritage; you can easily plan your visit to the tomb along with other nearby historical spots.</li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="min-w-0 space-y-6">
            <div>
              <h3 className="text-lg font-medium text-neutral-900">Plan Your Visit</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                The tomb is easily accessible from Hotel Kohinoor. Our front desk can assist with cab arrangements for a historical tour of Chainpur.
              </p>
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

      {/* Photo Gallery */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="mb-6">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Photo Gallery
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mt-1">
            Bakhtiyar Khan’s Tomb & Surroundings
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <figure>
            <div className="relative aspect-[4/3] xl:aspect-auto xl:h-72 overflow-hidden rounded-sm">
              <Image src="/bakhtiyar-1.jpg" alt="Bakhtiyar Khan Tomb Exterior" fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-sm text-neutral-600">Bakhtiyar Khan Tomb Exterior</figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[4/3] xl:aspect-auto xl:h-72 overflow-hidden rounded-sm">
              <Image src="/bakhtiyar-2.jpg" alt="Interior Corridor" fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-sm text-neutral-600">Interior Architecture</figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[4/3] xl:aspect-auto xl:h-72 overflow-hidden rounded-sm">
              <Image src="/bakhtiyar-3.jpg" alt="Surrounding Landscape" fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-sm text-neutral-600">Surrounding Heritage Site</figcaption>
          </figure>
        </div>
      </section>

      <Footer />
    </div>
  );
}
