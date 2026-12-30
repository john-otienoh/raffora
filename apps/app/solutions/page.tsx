import type { Metadata } from "next";
import { SolutionsOverview } from "@/components/public-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Solutions", "See how Raffora’s current raffle workflow and planned platform capabilities relate to AGMs, conferences, corporate events and fundraisers.", "/solutions/");
export default function Page() { return <SolutionsOverview />; }
