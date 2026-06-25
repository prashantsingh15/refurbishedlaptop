import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nmeadvance.example";
  return [
    "",
    "/shop",
    "/new-laptops",
    "/refurbished-laptops",
    "/gaming",
    "/macbooks",
    "/corporate"
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8
  }));
}
