import type { Metadata } from "next";
import localFont from "next/font/local";
import styles from "./home.module.css";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { WelcomeSection } from "@/components/welcome-section";
import { DestinationsSection } from "@/components/destinations-section";
import { RoomsSection } from "@/components/rooms-section";
import { MarriageHallSection } from "@/components/marriage-hall-section";
import { GallerySection } from "@/components/gallery-section";
import { ReviewsSection } from "@/components/reviews-section";
import { FaqSection } from "@/components/faq-section";
import { LatestBlogsSection } from "@/components/latest-blogs-section";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { DEFAULT_HOTEL_SETTINGS } from "@/lib/hotel-settings";

const headingFont = localFont({
  src: "./fonts/cormorant-garamond.woff2",
  weight: "500",
  variable: "--hotel-heading-font",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const title = "Hotel in Bhabua, Kaimur Bihar | Hotel Kohinoor";
const heroImage = "/rooms/standard-double/photo-01.jpg";
const description = "Looking for a hotel in Bhabua, Bihar? Explore rooms, facilities and rooftop banquet space at Hotel Kohinoor. Check availability and book directly.";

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
    images: [heroImage],
  },
};

export default function Home() {
  return (
    <div className={`${styles.home} ${headingFont.variable} relative min-h-screen bg-background text-foreground font-poppins selection:bg-neutral-900 selection:text-white`}>
      <Navbar overHero />
      <JsonLd data={{
        "@type": "Hotel",
        "@id": "https://kohinoorhotel.in/#hotel",
        name: "Hotel Kohinoor",
        url: "https://kohinoorhotel.in/",
        image: `https://kohinoorhotel.in${heroImage}`,
        telephone: DEFAULT_HOTEL_SETTINGS.mobile.replace(/\s/g, ""),
        address: { "@type": "PostalAddress", addressLocality: "Bhabua", addressRegion: "Bihar", addressCountry: "IN" },
      }} />
      <main>
        <Hero imageSrc={heroImage} />
        <div className={styles.sections}>
          <RoomsSection />
          <div className={styles.whiteSection}>
            <WelcomeSection />
          </div>
          <DestinationsSection />
          <div className={styles.whiteSection}>
            <MarriageHallSection />
          </div>
          <ReviewsSection />
          <div className={styles.whitePanel}>
            <LatestBlogsSection />
          </div>
          <FaqSection />
          <div className={styles.whitePanel}>
            <GallerySection />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
