import type { Metadata } from "next";
import Script from "next/script";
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
      streetAddress: "Jai Prakash Chowk, Ward No. 4, Chainpur Road",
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
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MZJLW36M"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MZJLW36M');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-427B05BMX3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-427B05BMX3');
          `}
        </Script>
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
