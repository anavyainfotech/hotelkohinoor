import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogs";
import { ROOMS_DATA } from "@/data/rooms-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kohinoorhotel.in";
  const staticRoutes = [
    "",
    "/about",
    "/rooms",
    "/accommodations",
    "/amenities",
    "/book",
    "/contact",
    "/destinations",
    "/destinations/karamchat-dam",
    "/destinations/karkatgarh",
    "/destinations/mundeshwari-temple",
    "/destinations/shergarh-fort",
    "/destinations/telhar-kund",
    "/dining",
    "/suites",
    "/blog",
    "/privacy-policy",
    "/refund-policy",
    "/terms-and-conditions",
  ];
  const detailRoutes = [
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    ...ROOMS_DATA.map((room) => `/rooms/${room.slug}`),
  ];

  return [...staticRoutes, ...detailRoutes].map((route) => {
    const isHomePage = route === "";
    return {
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: isHomePage ? "daily" : "weekly",
      priority: isHomePage ? 1 : 0.8,
    };
  });
}
