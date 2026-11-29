import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Best Hotel in Bhabua | Hotel Kohinoor Jay Prakash Chowk",
    template: "%s | Hotel Kohinoor Bhabua",
  },
  description:
    "Top rated hotel in Bhabua, Kaimur at Jay Prakash Chowk, Ward No. 4, Chainpur Road – 821101. Luxury AC rooms, near Maa Mundeshwari Temple & waterfalls.",
  keywords: [
    "Kohinoor Hotel",
    "Kohinoor Hotel Bhabua",
    "Hotel Kohinoor",
    "Hotel Kohinoor Bhabua",
    "Kohinoor Hotel Kaimur",
    "Hotel in Bhabua",
    "Best Hotel in Bhabua",
    "Hotel near Jay Prakash Chowk Bhabua",
    "Hotel near Maa Mundeshwari Temple",
    "Budget AC Rooms in Bhabua",
    "Hotel in Kaimur Bihar",
    "Online Room Booking Bhabua",
  ],
  metadataBase: new URL("https://hotelkohinoorbhabua.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://hotelkohinoorbhabua.com",
    siteName: "Hotel Kohinoor Bhabua",
    title: "Hotel Kohinoor | Best Hotel in Bhabua",
    description: "Comfortable rooms and 24x7 hospitality at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua – 821101.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hotelSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: "Hotel Kohinoor",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jay Prakash Chowk, Ward No. 4, Chainpur Road",
      addressLocality: "Bhabua",
      addressRegion: "Bihar",
      postalCode: "821101",
      addressCountry: "IN",
    },
    telephone: "+91-94310-88200",
  };
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${poppins.className}`}>
      <body className={`${poppins.className} bg-background text-foreground min-h-screen antialiased transition-colors duration-300`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
        />
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
