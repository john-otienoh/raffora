import type { MetadataRoute } from "next";
import { absoluteUrl, publicPaths } from "@/lib/seo";

// Only public, indexable pages. The 404 page and any private or app routes are excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths().map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7
  }));
}
