import type { MetadataRoute } from "next";
import { articles, products, solutions } from "@/lib/site-content";
import { siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/products/", "/solutions/", "/pricing/", "/about/", "/contact/", "/security/", "/blog/"];
  return [
    ...routes.map((route) => ({ url: new URL(route, siteOrigin).toString() })),
    ...products.map((product) => ({ url: new URL(`/products/${product.slug}/`, siteOrigin).toString() })),
    ...solutions.map((solution) => ({ url: new URL(`/solutions/${solution.slug}/`, siteOrigin).toString() })),
    ...articles.map((article) => ({ url: new URL(`/blog/${article.slug}/`, siteOrigin).toString() }))
  ];
}
