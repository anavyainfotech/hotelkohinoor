"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUp, ArrowRight } from "lucide-react";
import { useHotelSettings } from "@/lib/use-hotel-settings";

export function Footer() {
  const settings = useHotelSettings();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-950 text-white pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-neutral-800">
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <Image
                    src="/kohinoor-logo.png"
                    alt="Hotel Kohinoor Diamond Logo"
                    width={56}
                    height={56}
                    className="object-contain filter invert"
                  />
                </div>
                <div className="flex flex-col -space-y-1">
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-neutral-300">
                    HOTEL
                  </span>
                  <span className="text-xl sm:text-2xl font-semibold tracking-wide text-white">
                    KOHINOOR
                  </span>
                </div>
              </Link>

              <p className="mt-5 text-sm text-neutral-300 font-normal leading-relaxed max-w-sm">
                Located at Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur. Experience warm traditional hospitality, modern amenities, and peaceful stays in the heart of Kaimur.
              </p>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm font-normal text-neutral-200">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors">
                  About Hotel
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition-colors">
                  Hotel Blog & Guides
                </Link>
              </li>
              <li>
                <Link href="/rooms" className="hover:text-amber-400 transition-colors">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link href="/rooms/rooftop-banquet-marriage-hall" className="hover:text-amber-400 transition-colors">
                  Rooftop Banquet Hall
                </Link>
              </li>
              <li>
                <Link href="/amenities" className="hover:text-amber-400 transition-colors">
                  Hotel Amenities
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-amber-400 transition-colors">
                  Popular Destinations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Nearby Attractions (3 cols) with active links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-white mb-4">
              Nearby Attractions
            </h4>
            <ul className="space-y-2.5 text-sm font-normal text-neutral-200">
              <li>
                <Link href="/destinations/mundeshwari-temple" className="hover:text-amber-400 transition-colors">
                  Maa Mundeshwari Temple
                </Link>
              </li>
              <li>
                <Link href="/destinations/telhar-kund" className="hover:text-amber-400 transition-colors">
                  Telhar Kund Waterfall
                </Link>
              </li>
              <li>
                <Link href="/destinations/karamchat-dam" className="hover:text-amber-400 transition-colors">
                  Karamchat Durgavati Dam
                </Link>
              </li>
              <li>
                <Link href="/destinations/karkatgarh" className="hover:text-amber-400 transition-colors">
                  Karkatgarh Eco Sanctuary
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-amber-400 transition-colors">
                  View All Destinations →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Location Info (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-white mb-4">
              Contact & Location
            </h4>
            <ul className="space-y-3.5 text-sm font-normal text-neutral-200">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="text-amber-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={17} className="text-amber-400 shrink-0" />
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                  <a href={`tel:${settings.landline.replace(/[^\d+]/g, "")}`} className="hover:text-amber-400 transition-colors">
                    {settings.landline}
                  </a>
                  <span className="hidden sm:inline text-neutral-500">/</span>
                  <a href={`tel:${settings.mobile.replace(/[^\d+]/g, "")}`} className="hover:text-amber-400 transition-colors">
                    {settings.mobile}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={17} className="text-amber-400 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-amber-400 transition-colors">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={17} className="text-amber-400 shrink-0" />
                <span>Open 24 Hours / 7 Days</span>
              </li>
            </ul>

            {/* Quick Booking Button */}
            <div className="mt-6">
              <Link
                href="/rooms"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
              >
                <span>Book Direct Online</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back To Top */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-neutral-400 font-normal text-center lg:text-left">
          <p>© 2026 Kohinoor and Sons Pvt Ltd. All rights reserved. · Powered by Anavya Infotech</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-neutral-200 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
