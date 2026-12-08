import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";
import { DEFAULT_HOTEL_SETTINGS } from "@/lib/hotel-settings";

export const metadata: Metadata = {
  metadataBase: new URL("https://kohinoorhotel.in"),
  title: "Hotel Kohinoor Bhabua",
  description: "Hotel Kohinoor in Bhabua, Kaimur offers rooms, in-house dining and on-site parking.",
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
    url: "https://kohinoorhotel.in/",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jai Prakash Chowk, Ward No. 4, Chainpur Road",
      addressLocality: "Bhabua",
      addressRegion: "Bihar",
      postalCode: "821101",
      addressCountry: "IN",
    },
    telephone: DEFAULT_HOTEL_SETTINGS.mobile.replace(/\s/g, ""),
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground min-h-screen antialiased transition-colors duration-300">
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
