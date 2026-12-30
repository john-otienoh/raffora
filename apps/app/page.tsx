import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CapabilityStrip } from "@/components/capability-strip";
import { HeroSection } from "@/components/hero-section";
import {
  FaqSection,
  FinalCtaSection,
  PlatformSection,
  ProductEcosystemSection,
  ProductExperienceSection,
  PricingSection,
  ResourcesSection,
  SolutionsSection,
  TrustedBrandsSection,
  TrustSection,
  WorkflowSection
} from "@/components/homepage-sections";

export const metadata: Metadata = pageMetadata(
  "Event operations and live prize draws",
  "Raffora’s current raffle app helps event organisers prepare entries and prizes, run a live draw and review results. Explore the wider platform roadmap.",
  "/"
);

export default function HomePage() {
  return (
    <main>
        <HeroSection />
        <TrustedBrandsSection />
        <CapabilityStrip />
        <PlatformSection />
        <ProductEcosystemSection />
        <WorkflowSection />
        <SolutionsSection />
        <ProductExperienceSection />
        <TrustSection />
        <ResourcesSection />
        <FaqSection />
        <PricingSection />
        <FinalCtaSection />
    </main>
  );
}
