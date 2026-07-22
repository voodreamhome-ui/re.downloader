import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog-data";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "", "downloader", "blog", "faq", "about", "contact",
    "privacy-policy", "terms", "disclaimer", "cookie-policy", "dmca",
  ].map((route) => ({
    url: `${site.url}/${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route === "downloader" ? 0.9 : 0.6,
  }));

  const blogRoutes = posts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...blogRoutes];
}
