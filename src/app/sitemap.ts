import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogs";
import { ROOMS_DATA } from "@/data/rooms-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kohinoorhotel.in";
  const staticRoutes = [
    "/",
    "/about",
    "/rooms",
    "/amenities",
    "/book",
    "/contact",
    "/destinations",
    "/destinations/bakhtiyar-khan-tomb",
    "/destinations/karamchat-dam",
    "/destinations/karkatgarh",
    "/destinations/mundeshwari-temple",
    "/destinations/shergarh-fort",
    "/destinations/telhar-kund",
    "/dining",
    "/blog",
    "/privacy-policy",
    "/refund-policy",
    "/terms-and-conditions",
  ];
  const detailRoutes = [
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    ...ROOMS_DATA.map((room) => `/rooms/${room.slug}`),
  ];

  return [...staticRoutes, ...detailRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
  }));
}
