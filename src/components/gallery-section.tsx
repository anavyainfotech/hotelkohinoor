"use client";

import * as React from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { DELUXE_COVER_IMAGE, DOUBLE_BED_NON_AC_COVER_IMAGE, SUPER_DELUXE_COVER_IMAGE } from "@/data/rooms-data";

const galleryItems = [
  {
    title: "Super Deluxe AC Room",
    image: SUPER_DELUXE_COVER_IMAGE,
    alt: "Beds and sofa seating in the Super Deluxe AC room",
  },
  {
    title: "Deluxe Double AC Room",
    image: DELUXE_COVER_IMAGE,
    alt: "Double bed and sofa in the Deluxe Double AC room",
  },
  {
    title: "Standard Double Bed AC",
    image: "/rooms/standard-double/photo-02.jpg",
    alt: "Standard Double Bed AC room with a sofa, coffee table and blue rug",
  },
  {
    title: "Double Bed Non-AC (Cooler)",
    image: DOUBLE_BED_NON_AC_COVER_IMAGE,
    alt: "Double Bed Non-AC room with a double bed, chairs and a wooden table",
  },
  {
    title: "Super Deluxe Seating",
    image: "/rooms/super-deluxe/tv-and-seating.jpg",
    alt: "TV wall and sofa seating in the Super Deluxe AC room",
  },
  {
    title: "Deluxe Room Interior",
    image: "/rooms/deluxe/photo-04.jpg",
    alt: "Deluxe Double AC room interior with ceiling lighting and a wall-mounted TV",
  },
];

export function GallerySection() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const firstCopyRef = React.useRef<HTMLElement>(null);
  const manualScrollUntil = React.useRef(0);
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);

  React.useEffect(() => {
    const viewport = scrollRef.current;
    if (!viewport || hovered || focused || reduceMotion) return;

    let frame = 0;
    let previous = 0;
    let spare = 0;

    function advance(now: number) {
      if (previous && now >= manualScrollUntil.current && firstCopyRef.current && viewport) {
        spare += Math.min(now - previous, 50) * 0.035;
        const pixels = Math.floor(spare);
        if (pixels > 0) {
          const loopWidth = firstCopyRef.current.offsetLeft;
          if (loopWidth > 0) viewport.scrollLeft = (viewport.scrollLeft + pixels) % loopWidth;
          spare -= pixels;
        }
      }
      previous = now;
      frame = window.requestAnimationFrame(advance);
    }

    const observer = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      previous = 0;
      if (entry.isIntersecting) frame = window.requestAnimationFrame(advance);
    });
    observer.observe(viewport);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [focused, hovered, reduceMotion]);

  return (
    <section
      aria-labelledby="gallery-title"
      className="w-full min-w-0 overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="mx-auto mb-6 w-full max-w-[1440px] px-4 sm:mb-8 sm:px-6 lg:px-8 2xl:max-w-8xl">
        <h2 id="gallery-title" className="text-3xl font-medium tracking-tight text-brand sm:text-4xl lg:text-5xl">
          Kohinoor Experience Gallery
        </h2>
        <p className="mt-2 max-w-xl text-sm font-light text-neutral-500">
          See the rooms and seating areas at Hotel Kohinoor in Bhabua.
        </p>
      </div>

      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="Gallery photos"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onPointerDown={() => { manualScrollUntil.current = performance.now() + 1800; }}
        onTouchMove={() => { manualScrollUntil.current = performance.now() + 1800; }}
        className="relative flex gap-4 overflow-x-auto pb-4 [scrollbar-width:none]"
      >
        {(reduceMotion ? galleryItems : [...galleryItems, ...galleryItems]).map((item, index) => {
          const isCopy = index >= galleryItems.length;
          return (
            <figure
              key={index}
              ref={index === galleryItems.length ? firstCopyRef : undefined}
              aria-hidden={isCopy || undefined}
              className="relative aspect-[6/5] w-[calc(50%-8px)] sm:aspect-square shrink-0 overflow-hidden rounded-sm bg-[var(--hotel-inset)] sm:w-[calc(33.333%-10.667px)] lg:w-[calc(25%-12px)] xl:w-[calc(20%-12.8px)]"
            >
              <Image
                src={item.image}
                alt={isCopy ? "" : item.alt}
                fill
                sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover object-center"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-linear-to-t from-black/80 via-black/35 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 text-sm font-medium leading-tight text-white sm:p-4 sm:text-base">
                {item.title}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
