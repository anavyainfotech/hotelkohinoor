"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Star, CheckCircle, Quote, ThumbsUp } from "lucide-react";

const reviews = [
  {
    name: "Rajesh Kumar Pandey",
    role: "Family Traveler",
    date: "Stayed 2 weeks ago",
    rating: 5,
    title: "Best stay near Maa Mundeshwari Temple",
    comment:
      "Visited Bhabua with my family for Mundeshwari temple darshan. Hotel Kohinoor at Jai Prakash Chowk, Ward No. 4, Chainpur Road was very convenient. The staff was extremely polite and helped us arrange transport. Rooms were clean and food was delicious.",
  },
  {
    name: "Amitabh Verma",
    role: "Business Traveler",
    date: "Stayed last month",
    rating: 5,
    title: "Prompt service & comfortable AC rooms",
    comment:
      "One of the most reliable hotels in Bhabua. Fast check-in, strong Wi-Fi for work, good power backup, and round-the-clock room service. Definitely recommended for anyone visiting Kaimur for work or leisure.",
  },
  {
    name: "Dr. Sunita Mishra",
    role: "Tourist from Patna",
    date: "Stayed 3 weeks ago",
    rating: 5,
    title: "Warm hospitality and great location",
    comment:
      "What stands out about Kohinoor is the owner and staff's humble behaviour. They treated us like family guests. Very safe environment for families and women travelers in the heart of the city.",
  },
];

export function ReviewsSection() {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = React.useState(false);

  React.useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      const carousel = carouselRef.current;
      if (!carousel) return;

      const card = carousel.querySelector<HTMLElement>("[data-review-card]");
      const gap = 24;
      const distance = card ? card.offsetWidth + gap : carousel.clientWidth;
      const reachesEnd = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 8;

      if (reachesEnd) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carousel.scrollBy({ left: distance, behavior: "smooth" });
      }
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="bg-[#fcfbf9] border-y border-neutral-100 py-12 sm:py-16 overflow-hidden">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header without upper rating badge */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Guest Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 mt-1 leading-tight">
            What Our Guests Say
          </h2>
          <p className="mt-2 text-sm text-neutral-500 font-light max-w-xl">
            Authentic feedback from families, pilgrims, and travelers who made Hotel Kohinoor their home in Bhabua.
          </p>
        </div>

        {/* Auto-scrolling Reviews Carousel */}
        <div
          ref={carouselRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none", scrollSnapType: "x mandatory" }}
        >
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.name}
              data-review-card
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="w-[88%] sm:w-[48.5%] lg:w-[calc((100%-48px)/3)] shrink-0 bg-white rounded-sm p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300"
              style={{ scrollSnapAlign: "start" }}
            >
              <div>
                {/* Stars & Quote */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-amber-500 gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={20} className="text-neutral-300" />
                </div>

                {/* Title */}
                <h3 className="text-base font-medium text-neutral-900 mb-2 leading-snug">
                  &ldquo;{rev.title}&rdquo;
                </h3>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-neutral-900 flex items-center gap-1.5">
                    <span>{rev.name}</span>
                    <CheckCircle size={13} className="text-emerald-600" />
                  </h4>
                  <span className="text-xs text-neutral-400 font-light">
                    {rev.role} • {rev.date}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600">
                  <ThumbsUp size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
