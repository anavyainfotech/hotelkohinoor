import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { Utensils, Coffee, Clock, Heart, Award, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Restaurant & Room Dining in Bhabua | Hotel Kohinoor",
  description:
    "Enjoy fresh veg & non-veg Indian delicacies, Chinese dishes and fast room service at Hotel Kohinoor's in-house kitchen at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101.",
};

const menuHighlights = [
  {
    category: "Indian Delicacies",
    items: [
      { name: "Paneer Butter Masala", desc: "Fresh cottage cheese simmered in rich buttery tomato cashew gravy", price: "₹220" },
      { name: "Dal Makhani", desc: "Slow-cooked black lentils simmered with cream and royal butter spices", price: "₹180" },
      { name: "Shahi Chicken Korma", desc: "Tender chicken cooked in aromatic royal spices and rich cashew nut curry", price: "₹280" },
      { name: "Jeera Pulao & Biryani", desc: "Fragrant long-grain basmati rice tossed with whole spices & herbs", price: "₹160" },
    ],
  },
  {
    category: "Quick Bites & Chinese",
    items: [
      { name: "Chilli Paneer Gravy", desc: "Wok-tossed paneer cubes with bell peppers, garlic, and soya reduction", price: "₹190" },
      { name: "Veg Hakka Noodles", desc: "Classic noodles stir-fried with seasonal crunchy farm vegetables", price: "₹140" },
      { name: "Crispy Chilli Chicken", desc: "Crispy boneless chicken tossed with spicy orient aromatics", price: "₹260" },
      { name: "Hot Vegetable Soup", desc: "Comforting clear vegetable broth with freshly ground black pepper", price: "₹110" },
    ],
  },
];

export default function DiningPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Header */}
      <section className="pt-10 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto border-b border-neutral-100">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
          Culinary Experiences
        </span>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-neutral-900 mt-2">
          In-House Dining & Room Service
        </h1>
        <p className="mt-3 text-base text-neutral-500 font-light max-w-2xl leading-relaxed">
          Savor freshly prepared vegetarian and non-vegetarian flavors crafted with hygienic ingredients and delivered right to your suite. Enjoy the best dining experience at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101.
        </p>
      </section>

      {/* Hero Visual Section */}
      <section className="py-5 sm:py-6 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="relative h-[320px] sm:h-[420px] w-full rounded-sm overflow-hidden mb-12">
          <Image
            src="/gallery-2.jpg"
            alt="Hotel Kohinoor Dining Experience"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 max-w-xl text-white">
            <span className="text-xs uppercase tracking-wider font-semibold text-amber-300">Fresh Flavors Daily</span>
            <h2 className="text-2xl sm:text-3xl font-medium mt-1">Homestyle Warmth, Restaurant Quality</h2>
            <p className="text-xs sm:text-sm text-neutral-200 mt-2 font-light">
              Available 7:00 AM to 11:00 PM for all in-house guests with prompt room delivery.
            </p>
          </div>
        </div>

        {/* Menu Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {menuHighlights.map((section) => (
            <div key={section.category} className="p-7 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
              <h3 className="text-xl font-medium text-neutral-900 pb-3 border-b border-neutral-200 flex items-center justify-between">
                <span>{section.category}</span>
                <Utensils size={18} className="text-neutral-400" />
              </h3>

              <div className="mt-3 space-y-2.5">
                {section.items.map((item) => (
                  <div key={item.name} className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-neutral-900">{item.name}</h4>
                      <p className="text-xs text-neutral-500 font-light mt-0.5">{item.desc}</p>
                    </div>
                    <span className="text-sm font-semibold text-neutral-900 shrink-0">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
