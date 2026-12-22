"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DELUXE_COVER_IMAGE, SUPER_DELUXE_COVER_IMAGE } from "@/data/rooms-data";

const galleryItems = [
  {
    title: "Super Deluxe AC Room",
    category: "Room Overview",
    image: SUPER_DELUXE_COVER_IMAGE,
    alt: "Beds and sofa seating in the Super Deluxe AC room",
  },
  {
    title: "Deluxe Double AC Room",
    category: "Room Overview",
    image: DELUXE_COVER_IMAGE,
    alt: "Double bed and sofa in the Deluxe Double AC room",
  },
  {
    title: "Standard Double Bed AC",
    category: "Room Overview",
    image: "/rooms/standard-double/photo-02.jpg",
    alt: "Standard Double Bed AC room with a sofa, coffee table and blue rug",
  },
  {
    title: "Double Bed Non-AC (Cooler)",
    category: "Room Overview",
    image: "/rooms/double-bed-non-ac/photo-02.jpg",
    alt: "Double Bed Non-AC room with an orange wall and wooden seating",
  },
  {
    title: "Super Deluxe Seating",
    category: "Super Deluxe AC",
    image: "/rooms/super-deluxe/tv-and-seating.jpg",
    alt: "TV wall and sofa seating in the Super Deluxe AC room",
  },
  {
    title: "Deluxe Room Interior",
    category: "Deluxe Double AC",
    image: "/rooms/deluxe/photo-04.jpg",
    alt: "Deluxe Double AC room interior with ceiling lighting and a wall-mounted TV",
  },
];

export function GallerySection() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.85;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto overflow-hidden">
      {/* Header with Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Visual Tour
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 mt-1 leading-tight">
            Kohinoor Experience Gallery
          </h2>
          <p className="mt-2 text-sm text-neutral-500 font-light max-w-xl">
            See the rooms and seating areas at Hotel Kohinoor in Bhabua.
          </p>
        </div>

        {/* Scroll Arrows */}
        <div className="flex items-center gap-2 self-start sm:self-end">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border border-[color:var(--hotel-control-line)] hover:border-black flex items-center justify-center text-neutral-800 hover:text-black transition-all active:scale-95 cursor-pointer bg-white"
            aria-label="Previous images"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full border border-[color:var(--hotel-control-line)] hover:border-black flex items-center justify-center text-neutral-800 hover:text-black transition-all active:scale-95 cursor-pointer bg-white"
            aria-label="Next images"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel (1 Row me 2 Images visible per view) */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scroll-smooth pb-4 no-scrollbar select-none snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {galleryItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="flex-shrink-0 w-[88vw] sm:w-[48.5%] lg:w-[calc(50%-10px)] snap-start group relative h-[300px] sm:h-[400px] lg:h-[460px] rounded-sm border border-[color:var(--hotel-line)] overflow-hidden cursor-pointer"
          >
            {/* Image */}
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(min-width: 1440px) 720px, (min-width: 640px) 50vw, 88vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            {/* Subtle Top Category Tag */}
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-sm bg-black/50 backdrop-blur-md text-[11px] font-medium text-white/90 uppercase tracking-wider">
              {item.category}
            </div>

            {/* Bottom Title on Image */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 z-10">
              <h3 className="text-lg sm:text-2xl font-medium text-white leading-tight">
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
