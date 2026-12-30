import type { Metadata } from "next";
import { PricingPage } from "@/components/public-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Pricing", "Raffora has not published prices or plan limits. Discuss event requirements and current product availability.", "/pricing/");
export default function Page() { return <PricingPage />; }
