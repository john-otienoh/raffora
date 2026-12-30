import type { Metadata } from "next";
import { SecurityPage } from "@/components/public-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Security", "A factual description of Raffora’s current raffle records, browser-based draw workflow and planned platform controls.", "/security/");
export default function Page() { return <SecurityPage />; }
