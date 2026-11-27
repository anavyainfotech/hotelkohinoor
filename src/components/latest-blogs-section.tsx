"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogs";

export function LatestBlogsSection() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section className="bg-[#fcfbf9] border-t border-neutral-100 py-12 sm:py-16 overflow-hidden">
      <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
              Stories & Insights
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 mt-1 leading-tight">
              Latest From Our Blog
            </h2>
            <p className="mt-2 text-sm text-neutral-500 font-light max-w-xl">
              Local travel guides, temple pilgrimage tips, and stories from Kaimur and Bhabua curated by Hotel Kohinoor.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-neutral-300 hover:border-black bg-white hover:bg-black text-neutral-900 hover:text-white text-xs sm:text-sm font-medium tracking-wide transition-all active:scale-95 group cursor-pointer"
            >
              <span>View All Articles</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* 3 Blog Cards Grid (rounded-sm matching hotel theme) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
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
                    <h3 className="text-lg font-medium text-neutral-900 group-hover:text-amber-800 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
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
      </div>
    </section>
  );
}
