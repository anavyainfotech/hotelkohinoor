import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blogs";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return {
      title: "Blog Post | Hotel Kohinoor Bhabua",
      description: "Read travel insights and temple guides for Bhabua and Kaimur.",
    };
  }

  // Ensure title <= 60 chars and description <= 150 chars
  const title = post.title.length > 55 ? post.title.slice(0, 52) + "..." : post.title;
  const description =
    post.excerpt.length > 145 ? post.excerpt.slice(0, 142) + "..." : post.excerpt;

  return {
    title,
    description,
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />

      <main className="pt-36 pb-16">
        {/* Breadcrumb & Navigation */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Blogs</span>
          </Link>
        </div>

        {/* Article Header */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <span className="inline-block bg-neutral-900 text-white text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-sm mb-3">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 mt-4 text-xs sm:text-sm text-neutral-400 font-light border-y border-neutral-100 py-3">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} className="text-amber-600" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {post.readTime}
              </span>
              <span>•</span>
              <span className="text-neutral-600 font-normal">By {post.author}</span>
            </div>
          </div>

          {/* Featured Hero Image */}
          <div className="relative w-full h-[320px] sm:h-[460px] rounded-sm overflow-hidden mb-10 bg-neutral-100">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover object-center"
            />
          </div>

          {/* Body Content */}
          <div className="text-neutral-700 font-light leading-relaxed text-base sm:text-lg space-y-6">
            <p className="text-lg sm:text-xl text-neutral-800 font-normal leading-relaxed border-l-2 border-neutral-900 pl-4 italic bg-[#fcfbf9] py-2">
              {post.excerpt}
            </p>
            {post.content.split("\n\n").map((para, i) => {
              const trimmed = para.trim();
              if (trimmed.startsWith("### ")) {
                return (
                  <h3 key={i} className="text-2xl font-medium text-neutral-900 mt-8 mb-3">
                    {trimmed.replace("### ", "")}
                  </h3>
                );
              }
              if (trimmed.startsWith("- ")) {
                const listItems = trimmed.split("\n").map((li) => li.replace(/^[-\*]\s*/, ""));
                return (
                  <ul key={i} className="list-disc pl-6 space-y-2 text-neutral-600 text-sm sm:text-base">
                    {listItems.map((item, idx) => (
                      <li key={idx} dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-neutral-900 font-medium">$1</strong>') }} />
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {trimmed}
                </p>
              );
            })}
          </div>

          {/* Same CTA Banner as Amenities */}
          <div className="mt-14 p-8 sm:p-12 rounded-sm bg-neutral-950 text-white flex flex-col md:flex-row items-center justify-between gap-6">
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

          {/* Related Articles */}
          {otherPosts.length > 0 && (
            <div className="mt-16 pt-10 border-t border-neutral-200/80">
              <h3 className="text-xl sm:text-2xl font-medium text-neutral-900 mb-6">
                More Articles You May Like
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherPosts.map((item) => (
                  <Link
                    key={item.id}
                    href={`/blog/${item.slug}`}
                    className="group block p-4 rounded-sm border border-neutral-200/80 hover:border-neutral-400 transition-all bg-white"
                  >
                    <div className="relative h-44 w-full rounded-sm overflow-hidden mb-3 bg-neutral-100">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-amber-700">
                      {item.category}
                    </span>
                    <h4 className="text-base font-medium text-neutral-900 mt-1 line-clamp-2 group-hover:text-amber-800 transition-colors">
                      {item.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
