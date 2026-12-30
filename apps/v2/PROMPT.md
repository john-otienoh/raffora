# Raffora Public Website — Master Claude Code Prompt

<!-- Hallmark · macrostructure: editorial-platform-narrative · theme: raffora-warm-ivory-and-midnight · genre: editorial / modern-minimal
pre-emit critique: P5 H5 E5 S5 R5 V5
slop test: required before every page group is considered complete
-->

## Mission

Act as the lead product designer, senior Next.js engineer, UX writer and accessibility/SEO engineer for **Raffora**.

Build the complete **static, public-facing, investor-ready SaaS marketing website** described by the repository's `sitemap.xml`. Implement every public route in the sitemap, using the page flows in `raffora-public-website-page-flows.md` if present, the content rules in `CONTENT_GUIDE.md`, the visual system in `DESIGN.md`, and the anti-slop/quality requirements in `SKILLS.md`.

This is a full public website build, not just a homepage mockup. The global header and footer are inherited shared components: build them once and use them across every page. Do not repeat their markup inside individual page components.

## Design-context gate — do this before editing

First inspect the repository and report a concise design-context note:

- Existing framework, Next.js version, App Router structure, package manager and scripts.
- Existing components, layout, fonts, CSS/tailwind configuration and design tokens.
- Existing `sitemap.xml`, `robots.txt`, `inspirations.md`, page-flow documents and README/agent instructions.
- Every file and image in `docs/images/` (including nested folders). Build a small reference inventory with filename, dimensions, subject and intended use.
- Existing logo/brand assets and the uploaded Raffora logo.
- Existing route tree and any work already implemented.

**Do not overwrite, delete or replace existing project files blindly.** Preserve current architecture and conventions where possible. Make additive, scoped changes. If this is a new repository, use the stack below. If it is an existing repository, adapt to what is already installed unless there is a compelling compatibility issue.

### Source precedence

1. Actual repository `sitemap.xml` — authoritative for route slugs and inclusion.
2. `inspirations.md` — primary source for approved wording, positioning, references, and content direction, if present.
3. `raffora-public-website-page-flows.md` or equivalent page-flow reference — page structure and content hierarchy.
4. `DESIGN.md`, `CONTENT_GUIDE.md`, `ASSETS.md`, `ROUTES.md` in this kit.
5. Existing approved repository content and assets.
6. Model-authored connective copy, only where needed and without inventing facts.

If two sources conflict, do not silently reconcile them. Report the conflict and prefer the higher-ranked source for its domain (sitemap for routes; inspirations for wording). Do not invent missing facts.

If `inspirations.md` is absent, state that in the build report. Continue using the approved Raffora positioning and route briefs in this kit, but mark content requiring confirmation. Do not fabricate testimonials, metrics, customers, partners, awards, compliance claims, or product availability.

## Product and brand context

**Brand:** Raffora  
**Tagline:** People. Moments. Possibilities.  
**One-liner:** Raffora is an all-in-one event technology platform that brings people, events and opportunities together through seamless ticketing, fundraising, auctions and audience engagement.

Raffora is a connected event technology platform for organisers, attendees, donors, sponsors, bidders and communities. The public website must communicate a broad event technology product, not a gambling or lottery business.

Core capability families:
- Event Management
- Ticketing & Registration
- Fundraising
- Auctions
- Raffles & Prize Draws
- Audience Engagement

Primary audiences include event organisers, associations, corporates, conference teams, fundraising organisations, AGM organisers, sponsors and prospective partners/investors.

## Technical direction

Preferred implementation:
- Next.js App Router
- React and TypeScript
- Tailwind CSS (use the repository's existing version)
- shadcn/ui only where it improves consistency; do not turn every section into a stock component
- Lucide icons if already installed
- Framer Motion only if already installed or if the animation needs justify the dependency
- Three.js / React Three Fiber only for one restrained, purposeful visual if it materially improves the experience. Do not add 3D merely to appear modern.
- Static-first rendering: Server Components by default, Client Components only for interaction.
- Local typed content for the six blog articles and page content.
- No backend, database, authentication, payment processing, subscription checkout, or live SaaS application logic.

Inspect `package.json` before adding dependencies. Avoid dependency bloat. Use `next/image`, `next/link`, semantic HTML and the existing lint/type-check setup.

## Pages and inherited chrome

Implement every indexable route in the actual `sitemap.xml`. Use `ROUTES.md` as the initial 24-route reference manifest and reconcile it with the actual sitemap.

Global layout:
- One inherited `SiteHeader`.
- One inherited `SiteFooter`.
- One shared page container and global typography/token system.
- Each route owns only its main content.
- Header and footer must not be duplicated in page-level components.
- Add a skip-to-content link and a semantic `<main id="main-content">`.

Build all routes, not just the overview pages:
- Homepage
- Products overview and six product detail pages
- Solutions overview and four solution detail pages
- Pricing
- About
- Contact
- Security
- Blog index and six full article pages

If the repository sitemap includes additional routes, implement them too. If it differs from `ROUTES.md`, update the route manifest and explain the difference.

## Visual direction

Use the approved Raffora palette and design rules in `DESIGN.md`. The uploaded logo is the brand authority. Build a premium, editorial, contemporary African SaaS identity with warmth and visual confidence. Avoid generic AI-generated landing-page patterns.

Use the three supplied event images as genuine visual evidence of Raffora's event-display use:
- ACEA Christmas Raffle 2026 winner display.
- Almasi Annual Awards Ceremony thank-you display.
- KAAO AGM 2026 raffle winner display.

These are real supplied images. Use them with accurate captions and contextual descriptions. Do not turn them into fabricated customer case studies, endorsements, testimonials or performance statistics. Do not infer that the named organisations endorse Raffora unless separately approved.

Use unDraw (`https://undraw.co/`) for selected supporting illustrations on pages such as Contact, About, Security or relevant product/solution heroes. Download only illustrations that fit the exact section, respect unDraw's licence/attribution terms, and recolour to the Raffora token palette where allowed. Do not use unDraw illustrations as a substitute for the supplied real event evidence.

The demo video is not ready. Add a deliberate, polished **“Product demo coming soon”** placeholder in the intended video section. Do not embed a fabricated video, fake play button that pretends to play, or unrelated stock footage. Make the placeholder visually intentional and easy to replace with a real video later.

## Structural variety — mandatory

Do not use the same hero → three cards → generic feature grid → CTA pattern on every route.

Choose a macrostructure that suits each page:
- Homepage: brand-led editorial opening → real-world event evidence → connected platform story → product ecosystem → use-case pathways → trust → editorial preview → conversion.
- Products overview: connected ecosystem map → capability index → product workflow → detailed product modules → selection guidance.
- Product detail pages: distinct product-specific opening → workflow narrative → operational capabilities → interface/evidence → related use cases → FAQs/CTA. Vary the section sequence and visual treatment by product.
- Solutions overview: event-type selector → needs-to-capability map → workflow story → solution pathways.
- Solution detail pages: event-specific timeline or operational journey → relevant capabilities → organiser considerations → outcome narrative → FAQs/CTA.
- Pricing: transparent pricing approach, approved plan information or clearly labelled enquiry model; never invent prices.
- About: brand story, purpose, operating principles and team only where verified. Do not fabricate founder/team biographies.
- Contact: direct contact pathways and a usable enquiry form only if a real submission endpoint exists. Otherwise provide a clearly labelled non-submitting prototype or mailto contact, and state the behaviour accurately.
- Security: explain implemented controls only. Unverified certifications/compliance statements must not appear.
- Blog index: editorial discovery with categories and readable article cards.
- Blog articles: varied editorial layouts with table of contents, pull quotes, diagrams/checklists and contextual product links where useful. Avoid making all six articles visually identical.

## Content and truth constraints

- No invented numbers, adoption claims, conversion improvements, customer counts, case-study counts, testimonials, partner logos, investor endorsements, awards, certifications or security guarantees.
- Do not publish placeholder prices as if real.
- Do not claim Stripe, M-Pesa, refunds, subscription billing or payment processing are live.
- Do not imply that a planned product feature is currently available. Distinguish current capability, concept, and roadmap where needed.
- For raffle/prize-draw content, avoid casino/gambling imagery and avoid implying legal compliance across jurisdictions. Add a neutral note that organisers are responsible for ensuring activities comply with applicable laws and event rules, subject to legal review.
- AGM pages must not imply that general audience engagement tools replace formal voting, proxies, quorum, resolutions or statutory meeting records.
- Blog content should be useful, accurate, and not padded with generic AI filler. Do not invent research or cite non-existent sources.
- Use `metric to confirm` only in internal notes, not as public-facing copy. Prefer a non-metric layout until data is approved.

## Page content

Use `ROUTES.md` for route-specific section requirements and internal links. Use `CONTENT_GUIDE.md` for voice and editorial copy. Reuse exact approved language from `inspirations.md` when present. Do not blindly copy references' proprietary text; use them for positioning, vocabulary and factual context.

## Interactions

Implement only interactions that work:
- Responsive navigation and accessible mobile menu.
- Product/solution navigation links.
- FAQ accordions with keyboard support.
- Blog category filters only if they function with local content.
- Contact form validation and explicit success/error states. Do not fake successful submission when there is no endpoint.
- Buttons and CTAs must navigate or perform their stated action.
- Smooth anchor navigation only where appropriate.
- Reduced-motion preference must be respected.

No inert controls. No fake search, fake login, fake video playback, fake checkout, fake dashboard controls or fake live data.

## Animation and 3D

Use animation to support hierarchy and storytelling, not decorate every element:
- Subtle entrance transitions and scroll reveals.
- Small motion on product diagrams or event workflow illustrations.
- Tactile hover/focus feedback.
- A restrained hero visual motion if it remains fast and accessible.
- Avoid continuous motion, excessive parallax, cursor-following effects and large WebGL scenes.
- If Three.js is used, lazy-load it, provide a static fallback, respect reduced motion, and ensure mobile performance. Prefer CSS/SVG for most diagrams.

## SEO and static rendering

- Generate unique metadata per route: title, description, canonical URL and Open Graph metadata.
- Ensure one clear H1 per page and a logical H2/H3 hierarchy.
- Include the six article pages in the blog index and internal links.
- Add appropriate structured data: Organization, WebSite, BreadcrumbList, Article/BlogPosting and FAQPage only where the visible content supports it.
- Use the actual canonical domain from the repository's environment/config. If unknown, use a clearly documented placeholder and do not publish a guessed production domain.
- Sitemap must contain only canonical public indexable routes. Do not add login/dashboard/admin/private routes.
- `robots.txt` must reference the production sitemap.
- Add `llms.txt` only if useful and based on real site content.
- Add social sharing metadata and a branded fallback image.
- Optimise images and provide meaningful alt text.

## Required build process

### Phase 0 — Audit and plan
1. Inspect repository, dependencies, routes, sitemap, inspiration file, `docs/images/` and existing assets.
2. Produce a short audit summary.
3. Map every sitemap URL to a page component and metadata record.
4. Identify missing copy/assets and any conflicts.
5. Propose page macrostructures and design theme before coding.

### Phase 1 — Foundation
1. Configure design tokens, fonts, typography, spacing and container widths.
2. Implement root layout, global CSS, header, mobile navigation and footer.
3. Implement shared buttons, links, section wrappers, breadcrumbs, cards, FAQ, image wrappers and article primitives.
4. Add favicon and logo assets.
5. Implement 404 page and error boundaries.

### Phase 2 — Core pages
Build homepage, products overview, solutions overview, pricing, about, contact and security.

### Phase 3 — Product pages
Build all six product detail pages with genuinely different section rhythms and appropriate visuals.

### Phase 4 — Solution pages
Build all four solution detail pages with event-specific journeys and capability mappings.

### Phase 5 — Editorial
Build blog index and all six complete article pages. Use the exact article subjects in `ROUTES.md`. Do not use lorem ipsum or empty teaser pages.

### Phase 6 — Polish
Responsive refinements, transitions, image optimisation, accessibility, metadata, structured data, sitemap and robots.

### Phase 7 — Verification
Run all repository checks and test all routes. Verify 320, 375, 414, 768, 1024, 1280 and 1440 px. Check keyboard operation, reduced motion, contrast, image loading, internal links, metadata, no horizontal scroll, and console errors.

## Definition of Done

- [ ] Every route in actual `sitemap.xml` renders.
- [ ] Header and footer are inherited and not duplicated.
- [ ] Every page has a distinct, intentional macrostructure.
- [ ] The six blog articles are complete, not stubs.
- [ ] Supplied logo and event evidence are used appropriately.
- [ ] Demo video placeholder is present and honest.
- [ ] unDraw illustrations are used selectively and correctly.
- [ ] No fabricated metrics, testimonials, customer logos, awards or certifications.
- [ ] No payment/live-demo functionality is falsely represented.
- [ ] All CTAs work and all forms describe their real behaviour.
- [ ] SEO metadata, canonical URLs, robots and sitemap are correct.
- [ ] Mobile layout has no horizontal overflow at the required widths.
- [ ] Accessibility and reduced-motion checks pass.
- [ ] Lint, typecheck, tests and production build pass.
- [ ] Final report lists routes completed, files changed, missing content/assets, checks run and any remaining blockers.

## Final instruction

Do not stop after producing a homepage mockup or a plan. Implement the full sitemap. Work in coherent stages, verify each stage, and continue until every route meets the Definition of Done. If a critical source file or production fact is missing, do not fabricate it; use an honest, clearly marked placeholder and report it.
