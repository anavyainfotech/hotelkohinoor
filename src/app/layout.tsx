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
  title: "Hotel in Bhabua | Hotel Kohinoor - AC Rooms & Dining",
  description:
    "Book AC and cooler rooms at Hotel Kohinoor in Bhabua, Kaimur. Enjoy in-house dining, on-site parking and a 24-hour front desk, about 12 km from Maa Mundeshwari Temple.",
  metadataBase: new URL("https://kohinoorhotel.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://kohinoorhotel.in",
    siteName: "Hotel Kohinoor Bhabua",
    title: "Hotel in Bhabua | Hotel Kohinoor - AC Rooms & Dining",
    description:
      "Book AC and cooler rooms at Hotel Kohinoor in Bhabua, Kaimur. Enjoy in-house dining, on-site parking and a 24-hour front desk, about 12 km from Maa Mundeshwari Temple.",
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
