import type { Metadata } from "next";
import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { ParallaxHeroImage } from "@/components/parallax-hero-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blogs";
import { JsonLd } from "@/components/json-ld";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Bold inline: **text** → <strong>
function applyInlineBold(text: string): string {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong class="text-neutral-900 font-semibold">$1</strong>');
}

// Line-by-line content parser so heading+list in same block renders correctly
function renderContent(content: string): React.ReactNode[] {
  const lines = content.split("\n").map((l) => l.trim());
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line) { i++; continue; }

    // Article section heading
    if (line.startsWith("### ")) {
      const text = line.replace(/^###\s*/, "");
      nodes.push(
        <h2 key={i} className="text-xl sm:text-2xl font-semibold text-neutral-900 mt-8 mb-2">
          {text}
        </h2>
      );
      i++;
      continue;
    }

    // List block — collect consecutive list lines
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].startsWith("- ") || lines[i].startsWith("* "))) {
        items.push(lines[i].replace(/^[-*]\s*/, ""));
        i++;
      }
      nodes.push(
        <ul key={`ul-${i}`} className="list-disc pl-6 space-y-2 text-neutral-600 text-sm sm:text-base">
          {items.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: applyInlineBold(item) }} />
          ))}
        </ul>
      );
      continue;
    }

    // Regular paragraph — collect consecutive non-heading, non-list lines
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i] &&
      !lines[i].startsWith("### ") &&
      !lines[i].startsWith("- ") &&
      !lines[i].startsWith("* ")
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      const html = applyInlineBold(paraLines.join(" "));
      nodes.push(
        <p key={`p-${i}`} className="text-sm sm:text-base text-neutral-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: html }} />
      );
    }
  }

  return nodes;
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

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      images: [post.image],
    },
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
  const url = "https://kohinoorhotel.in/blog/" + slug;

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />
      <JsonLd data={{
        "@type": "BlogPosting",
        "@id": url + "#article",
        mainEntityOfPage: url,
        headline: post.title,
        description: post.excerpt,
        image: new URL(post.image, url).href,
        author: { "@type": "Organization", name: post.author },
        datePublished: new Date(post.date + " 00:00:00 UTC").toISOString().slice(0, 10),
      }} />

      <main className="pt-4 sm:pt-6 pb-16">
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
            <ParallaxHeroImage
              src={post.image}
              alt={post.title}

              priority
              travel={72}
              sizes="(min-width: 768px) 48rem, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Body Content */}
          <div className="text-neutral-700 font-light leading-relaxed text-base sm:text-lg space-y-6">
            <p className="text-lg sm:text-xl text-neutral-800 font-normal leading-relaxed border-l-2 border-neutral-900 pl-4 italic bg-[#fcfbf9] py-2">
              {post.excerpt}
            </p>
            {renderContent(post.content)}
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {post.links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="font-medium text-neutral-900 underline underline-offset-4">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <section aria-labelledby="article-faqs" className="mt-12 border-t border-neutral-200 pt-8">
            <h2 id="article-faqs" className="text-2xl font-semibold text-neutral-900">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
              {post.faqs.map(({ question, answer }) => (
                <details key={question} className="px-2 py-4">
                  <summary className="cursor-pointer font-medium text-neutral-900">{question}</summary>
                  <p className="mt-3 pl-4 text-sm leading-relaxed text-neutral-700">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="article-sources" className="mt-8">
            <h2 id="article-sources" className="text-lg font-semibold text-neutral-900">Travel information sources</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral-700">
              {post.sources.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="underline underline-offset-4">{label}</a>
                </li>
              ))}
            </ul>
          </section>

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
