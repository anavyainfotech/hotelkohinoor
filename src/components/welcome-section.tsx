"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { MapPin, Clock, Utensils, ShieldCheck, PhoneCall } from "lucide-react";

export function WelcomeSection() {
  const highlights = [
    {
      icon: MapPin,
      title: "Prime Location",
      desc: "Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua — near Maa Mundeshwari Temple & main market.",
    },
    {
      icon: Clock,
      title: "24/7 Front Desk",
      desc: "Round-the-clock room service and dedicated hospitality support.",
    },
    {
      icon: Utensils,
      title: "In-House Dining",
      desc: "Fresh multi-cuisine vegetarian & non-vegetarian culinary delights.",
    },
    {
      icon: ShieldCheck,
      title: "Comfort & Security",
      desc: "Power backup generator, parking, attached baths & sanitized rooms.",
    },
  ];

  return (
    <section className="pt-6 pb-8 sm:pt-8 sm:pb-10 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Uploaded Reception Staff Image (rounded-sm) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative h-[460px] sm:h-[520px] w-full rounded-sm overflow-hidden shadow-md">
              <Image
                src="/reception-staff.jpg"
                alt="Hotel Kohinoor Reception Front Desk"
                fill
                priority
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hotel Details & Google Profile Insights */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Title with reduced font weight & no extra upper badge */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-tight">
            Welcome to Hotel Kohinoor
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed font-light">
            Situated at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Hotel Kohinoor is one of the most trusted destinations for comfortable, welcoming stays in Bhabua, Kaimur. Whether you are visiting for family leisure, a pilgrimage to the historic Maa Mundeshwari Temple, or business travel, our team ensures warmth and attentive care around the clock.
          </p>

          <p className="mt-2 text-sm sm:text-base text-neutral-500 leading-relaxed font-light">
            Highly recommended on Google for helpful staff, neat rooms, and convenient access to local markets, we take pride in offering true warmth combined with reliable modern essentials.
          </p>

          {/* Highlights Grid with tight gap */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6 pt-5 border-t border-neutral-100">
            {highlights.map((item) => (
              <div key={item.title} className="flex items-start gap-3 p-2.5 rounded-sm hover:bg-neutral-50 transition-colors">
                <div className="w-9 h-9 rounded-sm bg-neutral-100 flex items-center justify-center shrink-0 text-neutral-800">
                  <item.icon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-neutral-900">{item.title}</h3>
                  <p className="text-xs text-neutral-500 mt-0.5 leading-normal">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Action Call */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 px-7 py-3 rounded-full bg-black text-white hover:bg-neutral-800 text-sm font-normal tracking-wide shadow-md active:scale-95 transition-all cursor-pointer">
              <span>Explore Our Rooms</span>
            </button>
            <div className="flex items-center gap-2 text-sm font-normal text-neutral-600">
              <PhoneCall size={16} className="text-neutral-800" />
              <span>Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
