import type { Metadata } from "next";
import { AboutPage } from "@/components/public-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("About", "Learn about Raffora’s current raffle product and the event platform it is building around it.", "/about/");
export default function Page() { return <AboutPage />; }
