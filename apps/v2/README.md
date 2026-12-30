# Raffora Public Website — Claude Agent Build Kit

This kit instructs Claude Code to build the complete **static, investor-facing Raffora marketing website** using the existing repository, the project's `sitemap.xml`, and the page-flow/content references.

## Files in this kit

- `PROMPT.md` — master execution brief and build sequence.
- `DESIGN.md` — visual system, page composition, responsive and motion direction.
- `SKILLS.md` — Claude agent operating skills, anti-slop gates, accessibility, SEO and QA.
- `ROUTES.md` — public route manifest and page-level structural direction.
- `CONTENT_GUIDE.md` — brand voice, copy rules, editorial guidance and content truth policy.
- `ASSETS.md` — uploaded evidence, logo, illustration and demo-video instructions.

## Before running Claude Code

1. Copy these files into the root of the Raffora frontend repository.
2. Put the uploaded logo at `public/brand/raffora-logo.webp`.
3. Put the three event evidence images at:
   - `public/images/evidence/acea-christmas-raffle.webp`
   - `public/images/evidence/almasi-awards.webp`
   - `public/images/evidence/kaao-agm-raffle.webp`
4. Place the original `sitemap.xml` and `inspirations.md` in the repository root if they are not already there.
5. Place any other approved website design references in `docs/images/`. The agent must inspect this folder before designing.
6. Run Claude Code from the repository root and provide `PROMPT.md` as the implementation brief.

## Important source note

The prior Raffora page-flow document was available as a project reference and its 24 routes are represented in `ROUTES.md`. The file named `inspirations.md` was **not found in the available project Library during preparation of this kit**. The master prompt therefore instructs Claude to locate and use it if present in the actual repository. If it is absent, Claude must report that fact, use the approved brand and page-flow content in this kit, and avoid inventing customer claims or unsupported copy.

The original `sitemap.xml` was not available as a readable attached file during preparation. `ROUTES.md` records the 24-route inventory from the saved page-flow specification. Claude must inspect the repository's actual `sitemap.xml` and reconcile the route manifest against it before implementation. Do not silently change slugs.

## Uploaded source assets

The uploaded logo and event images are supplied separately in this conversation. Copy them into the paths above; they are not embedded in this ZIP archive.

## Build scope

Build all public pages in the sitemap. The global header and footer are inherited shared components and must be implemented once. This is a static marketing/investor-facing site; it is not the authenticated SaaS application and must not implement backend workflows, payments, or a live product demo.
