import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Wifi, Zap, Car, UtensilsCrossed, ShieldCheck, Clock, Luggage, Sparkles, Tv, PhoneCall, BedDouble } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/amenities" },
  title: "Hotel with Parking in Bhabua | Hotel Kohinoor",
  keywords: ["hotel with parking in Bhabua"],
  description:
    "Hotel Kohinoor in Bhabua offers on-site guest parking, Wi-Fi, power backup, in-house dining and a 24-hour front desk.",
};

const allAmenities = [
  {
    icon: Zap,
    title: "100% Power Generator Backup",
    description: "Complete unhindered electricity and air-conditioning backup ensuring your comfort 24 hours a day without interruptions.",
  },
  {
    icon: Wifi,
    title: "High-Speed Wi-Fi",
    description: "Complimentary wireless internet connectivity throughout rooms and public hotel areas for streaming and business work.",
  },
  {
    icon: Clock,
    title: "24/7 Front Desk & Concierge",
    description: "Round-the-clock check-in support, travel guidance, local temple visit assistance, and dedicated guest care.",
  },
  {
    icon: UtensilsCrossed,
    title: "In-House Dining & Room Service",
    description: "Multi-cuisine fresh vegetarian and non-vegetarian delicacies prepared hygienicly and delivered straight to your suite.",
  },
  {
    icon: Car,
    title: "Secure On-Site Parking",
    description: "Ample parking area within premises with round-the-clock security surveillance for cars and personal travel vehicles.",
  },
  {
    icon: ShieldCheck,
    title: "Sanitized & Hygienic Bathrooms",
    description: "Attached modern bathrooms with continuous hot and cold running water, fresh towels, and complimentary toiletries.",
  },
  {
    icon: Luggage,
    title: "Luggage Storage & Travel Desk",
    description: "Safe luggage keeping facilities and quick assistance for booking local taxis, auto rentals to Mundeshwari Temple & waterfalls.",
  },
  {
    icon: Tv,
    title: "Satellite LED Entertainment",
    description: "Modern LED screens in every room with national, regional, and entertainment satellite channels.",
  },
  {
    icon: BedDouble,
    title: "Daily Housekeeping & Fresh Linens",
    description: "Immaculate room cleaning, fresh crisp bedsheets, daily sanitization, and laundry services available on request.",
  },
];

export default function AmenitiesPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Page Header */}
      <section className="pt-10 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto border-b border-neutral-100">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
          Services & Comforts
        </span>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-neutral-900 mt-2">
          Hotel Amenities in Bhabua
        </h1>
        <p className="mt-3 text-base text-neutral-500 font-light max-w-2xl leading-relaxed">
          If you are driving to Bhabua, Hotel Kohinoor offers on-site guest parking. During your stay, you can also use the hotel Wi-Fi, in-house dining and 24-hour front desk.
        </p>
      </section>

      {/* Amenities Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {allAmenities.map((item) => (
            <div
              key={item.title}
              className="p-7 rounded-sm bg-[#fcfbf9] border border-neutral-200/80 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-sm bg-neutral-900 text-amber-400 flex items-center justify-center mb-5">
                  <item.icon size={22} />
                </div>
                <h3 className="text-lg font-medium text-neutral-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed mt-2.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-8 sm:p-12 rounded-sm bg-neutral-950 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold block mb-1">
              Bhabua Hospitality Leader
            </span>
            <h3 className="text-2xl font-medium">Need Special Event or Group Accommodations?</h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1">
              Contact our front desk for custom group pricing, wedding family stays, or Maa Mundeshwari Temple pilgrimage travel assistance in Bhabua.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-8 py-3.5 rounded-full bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all whitespace-nowrap"
          >
            Contact Desk
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
