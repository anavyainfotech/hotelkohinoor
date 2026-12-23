import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { DestinationDetailHeader } from "@/components/destination-detail-header";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations/telhar-kund" },
  title: "Telhar Kund Waterfall, Kaimur | Distance from Bhabua",
  description:
    "Telhar Kund Waterfall in Kaimur, Bihar, is about 32 km from Hotel Kohinoor in Bhabua. Find road travel tips, seasonal waterfall views and nearby Karamchat Dam.",
};

const galleryItems = [
  {
    src: "/telhar-kund-waterfall-hero.png",
    alt: "Wide view of Telhar Kund Waterfall in Kaimur",
    caption: "Telhar Kund Waterfall",
  },
  {
    src: "/telhar-kund-waterfall-close-up.png",
    alt: "Waterfall dropping into the gorge at Telhar Kund",
    caption: "Waterfall and Gorge",
  },
  {
    src: "/telhar-kund-kaimur-gorge.png",
    alt: "Green Kaimur hills and gorge near Telhar Kund",
    caption: "Kaimur Hills",
  },
];

export default function TelharKundPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-poppins">
      <Navbar overHero />

      <DestinationDetailHeader
        image={"/telhar-kund-waterfall-hero.png"}
        imageAlt={"Wide view of Telhar Kund Waterfall in Kaimur, Bihar"}
        category={"Nature & Eco-Tourism Wonder"}
        title={"Telhar Kund Waterfall"}
        intro={"Telhar Kund is a well-known waterfall in Kaimur district, on the Bhabua–Adhaura route. Water falls down the rocky hillside into a pool below, with forested slopes around the gorge. The amount of water changes with the season, and the falls are often strongest after the monsoon."}
        details={[["Location","Bhabua-Adhaura Road, Kaimur"],["Distance from hotel","32 km from Hotel Kohinoor"],["Drive time","~45 mins scenic drive"]]}
      />

      {/* Content */}
      <section className="mx-auto max-w-[1440px] px-4 pb-[clamp(2.5rem,5.5vw,6rem)] sm:px-6 lg:px-8 2xl:max-w-8xl">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
          <div className="min-w-0 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About Telhar Kund Waterfall in Kaimur</h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                The green surroundings make Telhar Kund a popular nature stop for visitors exploring Kaimur tourist places near Bhabua. It is around 32 km from Hotel Kohinoor. Roads and walking conditions can vary, so check local advice before setting out.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium text-neutral-900 mb-3">What to Know Before You Go</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 font-light leading-relaxed">
                <li>Post-monsoon months can offer stronger water flow; the view changes through the year.</li>
                <li>Wear shoes with a good grip and take care on wet or uneven ground.</li>
                <li>Keep a safe distance from the edge and follow any local signs or instructions.</li>
                <li>Carry drinking water and take your litter back with you.</li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="min-w-0 space-y-6">
            <div>
              <h3 className="text-lg font-medium text-neutral-900">Plan Your Day Trip</h3>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                For a day trip from Bhabua, you can pair Telhar Kund Waterfall with <Link href="/destinations/karamchat-dam" className="underline underline-offset-2">Karamchat Dam</Link>. Telhar Kund is about 32 km from Hotel Kohinoor; plan for roughly 45 minutes by road, depending on route and conditions.
              </p>

              <ul className="mt-4 list-disc pl-5 space-y-2 text-xs text-neutral-700">
                <li>Ask the hotel team about local transport options.</li>
                <li>Check road and weather conditions before leaving.</li>
                <li>You can plan Telhar Kund with other nearby Kaimur tourist places.</li>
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
                  Arrange Waterfall Taxi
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
            Telhar Kund Waterfall & Kaimur Hills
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
