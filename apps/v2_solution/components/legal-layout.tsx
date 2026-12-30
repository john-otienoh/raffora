import { Breadcrumbs, PageHero } from "@/components/primitives";

export const LEGAL_UPDATED = "27 December 2026";

// Shared layout for the privacy, terms and cookie pages. Each page supplies its own sections.
export function LegalLayout({
  title,
  lead,
  label,
  children
}: {
  title: string;
  lead: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label }]} />
      </div>
      <PageHero tone="ice" titleId="page-title" title={title} lead={lead} eyebrow={label} />
      <div className="container">
        <p className="legal-updated">Last updated: {LEGAL_UPDATED}</p>
      </div>
      <div className="container legal-body">{children}</div>
    </>
  );
}
