import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blogs";

export const metadata = {
  alternates: { canonical: "/blog" },
  title: "Bhabua Travel Blog & Kaimur Guides | Hotel Kohinoor",
  description:
    "Read Bhabua travel tips, Maa Mundeshwari Temple guides and Kaimur waterfall itineraries from Hotel Kohinoor.",
};

export default function BlogListingPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />

      {/* Header Banner */}
      <section className="pt-10 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto border-b border-neutral-100">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
          Stories & Insights
        </span>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-neutral-900 mt-2">
          Bhabua Travel Guides & Kaimur Attractions
        </h1>
        <p className="mt-3 text-base text-neutral-500 font-light max-w-2xl leading-relaxed">
          Explore local insights about Bhabua, sacred pilgrim shrines like Maa Mundeshwari, the enchanting waterfalls of Kaimur, and hotel hospitality updates.
        </p>
      </section>

      {/* Articles Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-sm overflow-hidden border border-neutral-200/80 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link href={`/blog/${post.slug}`} className="relative h-60 sm:h-64 w-full overflow-hidden block bg-neutral-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium tracking-wider uppercase px-2.5 py-1 rounded-sm">
                    {post.category}
                  </span>
                </Link>

                <div className="p-5">
                  <div className="flex items-center gap-4 text-xs text-neutral-400 font-light mb-2.5">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-amber-600" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-neutral-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="block">
                    <h2 className="text-lg font-medium text-neutral-900 group-hover:text-amber-800 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="mt-2 text-xs sm:text-sm text-neutral-500 font-light line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-xs text-neutral-400 font-light">
                    By {post.author}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-900 group-hover:text-amber-800 transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner (Exact same CTA as Amenities page) */}
        <div className="mt-12 p-8 sm:p-12 rounded-sm bg-neutral-950 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-medium">Need Special Event or Group Accommodations?</h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1">
              Contact our front desk for custom group pricing, wedding stays, or temple pilgrimage packages.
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
