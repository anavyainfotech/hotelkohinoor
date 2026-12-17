import type { Metadata } from "next";
import localFont from "next/font/local";
import styles from "./home.module.css";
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

const headingFont = localFont({
  src: "./fonts/cormorant-garamond.woff2",
  weight: "500",
  variable: "--hotel-heading-font",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const title = "Hotel Kohinoor Bhabua | Hotel in Kaimur, Bihar";
const description = "Stay at Hotel Kohinoor on Chainpur Road near Jai Prakash Chowk, Bhabua. Compare AC and cooler rooms, check rates and availability, and book directly.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["hotel in Bhabua", "hotel in Bhabhua", "hotel in Bhabua Kaimur", "Hotel Kohinoor Bhabua"],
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
    <div className={`${styles.home} ${headingFont.variable} min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white`}>
      <Navbar />
      <main>
        <Hero />
        <div className={styles.sections}>
          <RoomsSection />
          <MarriageHallSection />
          <WelcomeSection />
          <GallerySection />
          <ReviewsSection />
          <DestinationsSection />
          <LatestBlogsSection />
          <FaqSection />
          <CtaSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
