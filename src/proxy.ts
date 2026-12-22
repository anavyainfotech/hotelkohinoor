import { NextResponse, type NextRequest } from "next/server";
import { blogPosts } from "@/data/blogs";
import { ROOMS_DATA } from "@/data/rooms-data";

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const entries = section === "rooms" ? ROOMS_DATA : blogPosts;
  if (entries.some((entry) => entry.slug === slug)) return NextResponse.next();

  // Return the real 404 status before the dynamic route can stream its shell.
  return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
}

export const config = { matcher: ["/rooms/:slug", "/blog/:slug"] };
