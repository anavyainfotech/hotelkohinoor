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
