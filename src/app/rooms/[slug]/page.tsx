import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ROOMS_DATA } from "@/data/rooms-data";
import { isContactOnlyRoom } from "@/lib/room-pricing";
import RoomDetailClient from "./room-detail-client";

const site = "https://kohinoorhotel.in";
const banquetSlug = "rooftop-banquet-marriage-hall";

export function generateStaticParams() {
  return ROOMS_DATA.map(({ slug }) => ({ slug }));
}

type RoomPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = ROOMS_DATA.find((entry) => entry.slug === slug);
  if (!room) notFound();

  const title = slug === banquetSlug
    ? "Marriage & Banquet Hall in Bhabua | Hotel Kohinoor"
    : `${room.title} in Bhabua | Hotel Kohinoor`;
  const description = slug === banquetSlug
    ? "Plan your wedding, engagement or reception at Hotel Kohinoor’s rooftop banquet hall in Bhabua, Kaimur. Ask about venue availability and guest accommodation."
    : room.longDescription;
  const path = `/rooms/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
  };
}

export default async function RoomDetailPage({ params }: RoomPageProps) {
  const { slug } = await params;
  const room = ROOMS_DATA.find((entry) => entry.slug === slug);
  if (!room) notFound();

  const url = `${site}/rooms/${slug}`;
  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
      { "@type": "ListItem", position: 2, name: "Rooms", item: site + "/rooms" },
      { "@type": "ListItem", position: 3, name: room.title, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={{ "@graph": [
        breadcrumbs,
        ...(slug === banquetSlug ? [{
          "@type": "EventVenue", "@id": url + "#venue", name: room.title, url,
          address: { "@type": "PostalAddress", addressLocality: "Bhabua", addressRegion: "Bihar", addressCountry: "IN" },
        }] : !isContactOnlyRoom(slug) ? [{
          "@type": "HotelRoom",
          "@id": url + "#room",
          name: room.title,
          url,
          description: room.longDescription,
          containedInPlace: { "@id": site + "/#hotel" },
        }] : []),
      ] }} />
      <RoomDetailClient key={slug} room={room} venueDetails={slug === banquetSlug ? (
        <div className="space-y-6 text-sm leading-relaxed text-neutral-600">
          <section>
            <h2 className="mb-2 font-semibold text-neutral-900">Venue Layout and Packages</h2>
            <p>Ask the hotel which seating layouts fit your guest count and what your quote includes. Confirm catering, decoration, event timings and weather arrangements when you enquire.</p>
          </section>
          <section>
            <h2 className="mb-2 font-semibold text-neutral-900">Guest Accommodation</h2>
            <p>Guests can stay at the hotel. <Link href="/rooms" className="underline">Compare room types and guest accommodation</Link> and mention any rooms you need in your enquiry.</p>
          </section>
          <section>
            <h2 className="mb-2 font-semibold text-neutral-900">Event Questions</h2>
            <details className="border-b border-neutral-200 py-2"><summary className="cursor-pointer font-medium">How do I get a quote?</summary><p className="mt-2">Send your date, event type and guest count. The hotel can confirm pricing and what is included.</p></details>
            <details className="border-b border-neutral-200 py-2"><summary className="cursor-pointer font-medium">How do I confirm catering or cancellation terms?</summary><p className="mt-2">Ask the hotel to confirm catering options and share the event terms before paying a deposit.</p></details>
          </section>
        </div>
      ) : undefined} />
    </>
  );
}
