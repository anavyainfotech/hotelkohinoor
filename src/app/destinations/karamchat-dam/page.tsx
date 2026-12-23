import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { DestinationDetailHeader } from "@/components/destination-detail-header";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations/karamchat-dam" },
  title: "Karamchat Dam Distance from Bhabua, Route & Travel Guide",
  description:
    "Plan your trip to Karamchat Dam in Kaimur. Find directions from Bhabua and Mohania, practical travel tips and stay options in Bhabua.",
};

const destination = "Karamchat Dam, Bihar";
const routeOrigins = [
  { name: "Bhabua town centre", mapOrigin: "Bhabua, Bihar" },
  { name: "Mohania / Bhabua Road railway station", mapOrigin: "Bhabua Road Railway Station, Mohania, Bihar" },
];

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
    <div className="relative min-h-screen bg-background text-foreground font-poppins">
      <Navbar overHero />

      <DestinationDetailHeader
        image={"/karamchat-dam.jpg"}
        imageAlt={"Karamchat Dam & Durgavati Reservoir - Kaimur"}
        category={"Serene Reservoir & Eco-Lake"}
        title={"Karamchat Dam: Distance, Location and How to Reach"}
        intro={"Karamchat Dam, also called the Durgavati Reservoir, is a large water body in Kaimur district. The reservoir sits among the hills and open countryside, making it a quiet stop for visitors exploring places to visit near Bhabua."}
        details={[["Location","Durgavati River Valley, Kaimur"]]}
      />

      {/* Content */}
      <section className="mx-auto max-w-[1440px] px-4 pb-[clamp(2.5rem,5.5vw,6rem)] sm:px-6 lg:px-8 2xl:max-w-8xl">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
          <div className="min-w-0 space-y-8">
            <section aria-labelledby="dam-route">
              <h2 id="dam-route" className="text-2xl sm:text-3xl font-medium">Karamchat Dam Routes from Bhabua and Mohania</h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">Karamchat Dam is on the Durgavati River near Karamchat village. Road distance and driving time depend on your starting point and the route available on the day.</p>
              <table className="mt-4 w-full text-left text-sm">
                <thead className="border-b border-neutral-200"><tr><th scope="col" className="py-2">Starting point</th><th scope="col" className="py-2">Distance and driving time</th></tr></thead>
                <tbody>{routeOrigins.map(({ name, mapOrigin }) => (
                  <tr key={name} className="border-b border-neutral-200">
                    <td className="py-3 pr-3">{name}</td>
                    <td className="py-3"><a className="underline underline-offset-4" href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(mapOrigin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`}>Check current route</a></td>
                  </tr>
                ))}</tbody>
              </table>
              <p className="mt-3 text-sm text-neutral-600">Reservoir information from the <a href="https://rohtas.nic.in/tourist-place/karamchat-dam/" className="underline">District Rohtas tourism guide</a>.</p>
            </section>
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900">About Karamchat Dam in Kaimur</h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                If time and road conditions allow, pair the reservoir with nearby <Link href="/destinations/telhar-kund" className="underline underline-offset-2">Telhar Kund Waterfall</Link>. Check the driving route for each stop separately.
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
          <div className="min-w-0 space-y-6">
            <div>
              <h2 className="text-lg font-medium text-neutral-900">Where to Stay in Bhabua</h2>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2 leading-relaxed">
                <Link href="/" className="underline">Hotel Kohinoor in Bhabua</Link> offers AC and cooler rooms for travellers exploring Kaimur. <Link href="/rooms" className="underline">Compare room options</Link> before choosing your dates.
              </p>

              <ul className="mt-4 list-disc pl-5 space-y-2 text-xs text-neutral-700">
                <li>Ask the hotel team about local transport options.</li>
                <li>Check access and weather before leaving.</li>
              </ul>

              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/book"
                  className="w-full py-3 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-wider text-center hover:bg-neutral-800 transition-all"
                >
                  Check Room Availability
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
