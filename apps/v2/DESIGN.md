# Raffora — Public Website Design System

<!-- Hallmark · macrostructure: editorial-platform-narrative · theme: raffora-warm-ivory-and-midnight · genre: editorial / modern-minimal
pre-emit critique: P5 H5 E5 S5 R5 V5
slop test: pass only after responsive and visual QA
-->

## 1. Design-context

Raffora is an event-technology SaaS brand with an African foundation and international ambitions. The site is for prospective customers, organisers, partners and investors. It must feel credible, warm, contemporary and operationally grounded.

The supplied logo is the visual authority. It combines a Midnight Navy rounded-square mark, a Coral upper accent, a light geometric letterform, and a dark wordmark. Preserve its proportions and clear space. Do not redraw the logo in CSS or approximate it with text.

## 2. Genre and macrostructure

**Genre:** Editorial with modern-minimal product clarity.  
**Theme:** Warm Ivory / Midnight Navy with African Teal as the primary action accent.  
**Typography pairing:** Use a confident geometric sans for display and a highly readable sans for body. Prefer Sora or Manrope for display and Inter or Manrope for body, subject to local font availability and project licensing. Load via `next/font` and expose named CSS tokens.

Do not use a single generic page template. Every page family has its own composition:
- Home: editorial narrative and real event proof.
- Products: connected ecosystem and capability mapping.
- Product detail: product-specific workflow and feature story.
- Solutions: event-type pathways and timeline.
- Solution detail: event journey and operational narrative.
- Pricing: clear commercial explanation, not decorative pricing cards with invented figures.
- About: brand narrative and principles.
- Contact: human, direct, uncluttered contact experience.
- Security: structured trust explanation with precise claims.
- Blog: editorial index and article layouts.

## 3. Locked colour tokens

Define tokens once in global CSS. Every component must reference tokens. Do not scatter raw hex/OKLCH/RGB values through component styles.

| Token | Hex | Usage |
|---|---|---|
| `--color-midnight` | `#172B3A` | Main dark brand anchor, headings, dark surfaces |
| `--color-teal` | `#168878` | Primary brand accent, links, active states |
| `--color-coral` | `#F16B5B` | Small energetic highlights |
| `--color-gold` | `#E6B64C` | Opportunity/reward accent |
| `--color-ivory` | `#F5F3EC` | Dominant light surface |
| `--color-slate` | `#526172` | Supporting text and neutral elements |
| `--color-white` | `#FFFFFF` | Cards and high-contrast surfaces |
| `--color-ink` | `#10202B` | Deep text if needed; define as a named token |
| `--color-border` | `#D9DED9` | Hairline borders; define as a named token |
| `--color-muted-surface` | `#ECEFEA` | Quiet section background; define as a named token |

Use the 60–30–10 principle as a composition guide:
- 60% light foundation (Warm Ivory / White).
- 30% Midnight Navy and Teal surfaces/structure.
- 10% Coral and Gold accents combined.

Do not force every colour into every component. The main logo treatment should remain simple. Check text contrast; gold and coral are accents, not default body-text colours.

## 4. Typography tokens

Create tokens such as:
- `--font-display`
- `--font-body`
- `--font-mono` (only if needed)

Use responsive type scales with `clamp()`. Display headings should be expressive but legible. Use a strong editorial H1, concise supporting copy, comfortable body line-height and restrained letter spacing.

Avoid:
- All-caps body copy.
- Extremely thin display fonts.
- Oversized headings that overwhelm the content.
- Long lines of text.
- Excessive bold text.

## 5. Layout and spacing

Define spacing, radius, width and shadow tokens:
- `--container-max`
- `--page-gutter`
- `--section-space`
- `--radius-card`
- `--radius-control`
- `--shadow-soft`

Use a consistent grid but vary composition. Use asymmetry, offset visual blocks, editorial split layouts, full-bleed image moments and horizontal workflow diagrams where they serve the content.

Do not use identical 3-column cards for every page section. Use:
- Split text/image compositions.
- Large editorial statements.
- Horizontal capability rails.
- Alternating feature narratives.
- Timeline/process layouts.
- Evidence galleries.
- Product interface crops.
- Comparison tables only when the comparison is factual and useful.
- Editorial article layouts with a readable measure and optional table of contents.

## 6. Logo and brand assets

Use the provided source logo file. Preferred asset path:
`/brand/raffora-logo.webp`

- Preserve aspect ratio.
- Do not crop, stretch, recolour or place on low-contrast backgrounds.
- Create a separate icon asset only if supplied or derived from an approved vector source.
- Do not recreate the wordmark using a similar font.
- Provide meaningful alt text when the logo conveys brand identity; decorative duplicates can use empty alt text.

## 7. Real event evidence

Use the supplied photographs/screenshots as the strongest visual differentiator. They show real event display contexts:
- ACEA Christmas Raffle 2026 display, with a winner and prize.
- Almasi Annual Awards Ceremony closing/thank-you screen, including the stated Skyward Foundation proceeds message.
- KAAO AGM 2026 raffle display, with a winner ticket and Skyward ticket prize.

Use only captions supported by the image. Avoid asserting a formal customer relationship, endorsement, measurable success or product adoption beyond what the evidence itself establishes. Do not invent dates or details that are not legible.

Preferred asset paths:
- `/images/evidence/acea-christmas-raffle.webp`
- `/images/evidence/almasi-awards.webp`
- `/images/evidence/kaao-agm-raffle.webp`

Use `<figure>` and `<figcaption>` for meaningful evidence. Optimise responsive image sizes and do not use full-resolution originals when smaller versions suffice.

## 8. Illustration direction

Use unDraw illustrations from `https://undraw.co/` selectively for sections that need a human or conceptual visual, especially Contact, About, Security and selected solution pages.

Rules:
- Choose an illustration that directly supports the section meaning.
- Recolour with Raffora tokens where the licence/tool permits.
- Store downloaded assets locally; do not hotlink remote SVGs at runtime.
- Keep illustrations secondary to real event evidence.
- Do not use generic illustration cards in every section.
- Check the current unDraw licence and any attribution requirements before shipping.

## 9. Demo video placeholder

The demo video is still being prepared. Build a designed placeholder panel in the intended location:
- Label: `Product walkthrough`
- Main text: `A closer look at Raffora is coming soon.`
- Supporting line: `We're preparing a short walkthrough of the platform.`
- Optional disabled play glyph as decoration only; it must not imply playback.
- No fabricated video duration, thumbnail, transcript or embed URL.
- Make the panel replaceable by a real `<video>` or approved hosted embed later.

## 10. Motion principles

Motion should communicate state, hierarchy or continuity:
- Short entrance transitions for key content.
- Subtle image reveal or clip-path reveal.
- Gentle movement on a connected workflow diagram.
- Button hover/press states.
- FAQ open/close transitions.
- Small number/label transitions only when values are real.

Respect `prefers-reduced-motion`. Avoid:
- Constant floating objects.
- Excessive parallax.
- Scroll hijacking.
- Cursor-following blobs.
- Unnecessary 3D scenes.
- Long entrance delays.
- Animations that obscure text or reduce usability.

If Three.js/React Three Fiber is used, it must be lazy-loaded, lightweight, keyboard-safe where interactive, have a static fallback, and not be required to understand the page.

## 11. Responsive hard floor

Test 320, 375, 414, 768, 1024, 1280 and 1440 px.

- No horizontal scrolling.
- Use `overflow-x: clip` on `html` and `body`, not `hidden`.
- Grid tracks for image/content layouts use `minmax(0, 1fr)`.
- Long display headings use `overflow-wrap: anywhere` and `min-width: 0`.
- Section headings collapse to one column on mobile.
- Buttons and primary nav labels must not wrap into awkward two-line clickable text.
- Touch targets should be comfortably sized.
- Mobile navigation must be keyboard accessible and close on Escape / route selection.
- Avoid hover-only information.

## 12. Components — build only what the site needs

Global:
- `SiteHeader`
- `DesktopNavigation`
- `MobileNavigation`
- `SiteFooter`
- `SkipLink`
- `PageContainer`
- `Breadcrumbs`

Primitives:
- `ButtonLink`
- `SectionHeading`
- `Eyebrow` (use sparingly; maximum 1–2 per page)
- `ResponsiveImage`
- `Illustration`
- `EvidenceFigure`
- `ProductCard`
- `SolutionCard`
- `FeatureNarrative`
- `WorkflowTimeline`
- `FAQAccordion`
- `ArticleCard`
- `ArticleLayout`
- `ContactForm`
- `DemoPlaceholder`

Do not create components merely to abstract one-off markup. Prefer composition over over-engineering.

## 13. Visual quality bar

The result should feel art-directed, not generated. Each page needs:
- One clear focal point.
- Deliberate hierarchy.
- A distinctive section rhythm.
- Appropriate visual evidence.
- Purposeful whitespace.
- A controlled colour balance.
- A useful next action.

Avoid generic SaaS gradients, random blobs, glassmorphism everywhere, excessive rounded cards, emoji icons, fabricated logos, fake dashboard screenshots and repeated three-card feature grids.
