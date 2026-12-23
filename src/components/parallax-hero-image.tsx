"use client";

import { useEffect, useRef } from "react";
import Image, { type ImageProps } from "next/image";
import { motion, useMotionValue, useReducedMotion } from "motion/react";

type ParallaxHeroImageProps = Omit<ImageProps, "fill"> & { travel?: number };

export function ParallaxHeroImage({
  alt,
  travel = 128,
  sizes = "100vw",
  className = "object-cover object-center",
  ...image
}: ParallaxHeroImageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const y = useMotionValue(0);

  useEffect(() => {
    if (reducedMotion) return;
    let pending = 0;

    function update() {
      pending = 0;
      const bounds = frame.current?.getBoundingClientRect();
      if (!bounds?.height) return;
      const progress = Math.max(0, Math.min(1, -bounds.top / bounds.height));
      y.set(progress * travel);
    }

    function scheduleUpdate() {
      if (!pending) pending = window.requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(pending);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [reducedMotion, travel, y]);

  return (
    <div ref={frame} className="pointer-events-none absolute inset-0 overflow-hidden" data-parallax-hero>
      <motion.div className="absolute inset-x-0 bottom-0" style={{ top: reducedMotion ? 0 : -travel, y: reducedMotion ? 0 : y }}>
        <Image {...image} alt={alt} fill sizes={sizes} className={className} />
      </motion.div>
    </div>
  );
}
