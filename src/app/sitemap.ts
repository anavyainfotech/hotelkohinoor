import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kohinoorhotel.in";
  const routes = [
    "",
    "/about",
    "/rooms",
    "/accommodations",
    "/amenities",
    "/book",
    "/contact",
    "/destinations",
    "/destinations/shergarh-fort",
    "/dining",
    "/suites",
    "/blog",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
