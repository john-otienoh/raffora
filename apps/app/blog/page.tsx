import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/public-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Insights",
  "Editorial drafts about event operations, registration, fundraising, auctions, AGMs and audience engagement.",
  "/blog/"
);

export default function Page() {
  return <BlogIndexPage />;
}
