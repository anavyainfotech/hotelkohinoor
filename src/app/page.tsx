import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { WelcomeSection } from "@/components/welcome-section";
import { DestinationsSection } from "@/components/destinations-section";
import { CtaSection } from "@/components/cta-section";
import { RoomsSection } from "@/components/rooms-section";
import { MarriageHallSection } from "@/components/marriage-hall-section";
import { GallerySection } from "@/components/gallery-section";
import { ReviewsSection } from "@/components/reviews-section";
import { FaqSection } from "@/components/faq-section";
import { LatestBlogsSection } from "@/components/latest-blogs-section";
import { Footer } from "@/components/footer";

const title = "Hotel Kohinoor Bhabua | AC Rooms, Dining & Parking";
const description = "Book a room at Hotel Kohinoor on Chainpur Road, Bhabua, Kaimur. Choose AC or cooler rooms with on-site parking and dining, about 12 km from Maa Mundeshwari Temple.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Hotel Kohinoor Bhabua",
    url: "/",
    title,
    description,
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />
      <Hero />
      <WelcomeSection />
      <DestinationsSection />
      <CtaSection />
      <RoomsSection />
      <MarriageHallSection />
      <GallerySection />
      <ReviewsSection />
      <FaqSection />
      <LatestBlogsSection />
      <Footer />
    </div>
  );
}
