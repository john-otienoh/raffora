import type { Metadata } from "next";
import { ProductsOverview } from "@/components/public-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Products", "See the Raffora raffle app, six product areas and the capabilities currently in development.", "/products/");
export default function Page() { return <ProductsOverview />; }
