# Raffora public website (v2)

Next.js App Router site for Raffora: 28 public pages (homepage, six products, four solutions, pricing, about, contact, security, insights index, six articles, three legal pages and the image and software credits page) plus a custom 404. See [CHECKLIST.md](CHECKLIST.md) for launch status.

## Run

```sh
npm install
cp .env.example .env.local   # optional locally; set NEXT_PUBLIC_SITE_URL before deployment
npm run dev                  # http://localhost:3000
npm run typecheck
npm run build && npm start
```

## Environment

- `NEXT_PUBLIC_SITE_URL`: canonical origin for canonical URLs, the sitemap, robots.txt and social previews. Set it to the production domain before deploying. Defaults to `http://localhost:3000`.
- `NEXT_PUBLIC_CONTACT_EMAIL`: inbox for the contact form. Defaults to `hello@raffora.co.ke`.

Only public values are read by the frontend. Do not add secrets to `NEXT_PUBLIC_*` variables.

## Structure

- `app/` routes. `page.tsx` is the homepage; `products/[slug]`, `solutions/[slug]` and `blog/[slug]` are generated from data and reject unknown slugs. `privacy`, `terms`, `cookies` and `credits` are the policy and credits pages.
- `app/globals.css` design tokens (Archivo display type, Inter body, the 16-column grid, motion, the dark theme), the header and its dropdowns, the footer, the logo carousel, cards and the scroll-to-top control. `app/pages.css` page-specific components, forms, print and reduced-motion rules.
- `app/layout.tsx` mounts the header, footer, smooth scrolling (Lenis), the reveal observer and the scroll-to-top control on every page.
- `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts`, `app/opengraph-image.tsx`: discovery files, all built from the same content.
- `lib/products.ts`, `lib/solutions.ts`, `lib/articles.ts`: content. `lib/navigation.ts`: the dropdown menus, icon names and the trusted-organisation logos. `lib/media.ts`: every image on the site with its credit. `lib/site.ts`: contact details, social handles and routes. `lib/seo.ts`: metadata and structured data. `lib/search.ts`: search index.
- `components/`: header and dropdown (`site-header.tsx`, `nav-dropdown.tsx`), footer, logo carousel (`trusted-logos.tsx`), format tabs (`use-case-tabs.tsx`), scroll-to-top, smooth scroll, reveal observer, search, theme toggle, contact form, product, solution and article layouts, shared primitives, social and Lucide icons.
- `public/images/illustrations/`: original illustrations made for Raffora (flat artwork, used for the formats and blog articles). `public/images/evidence/`: the three event displays supplied with the project. `public/images/partners/`: the Skyward, KAAO and AeroClub logos shown in the carousel.
- `design/illustrations/`: the SVG sources and the script that renders them to JPEG. Edit the sources there and re-render; the JPEGs in `public/` are the files the site uses.

## Images and credits

- Every image is local and listed in `lib/media.ts`, with its kind, author, licence and source. The credits page at `/credits/` lists them all, with the licences of the fonts, icons and libraries.
- Blog cards and article pages show a credit on the image. Illustrations are credited to Raffora as original artwork.
- To replace an illustration with a licensed photograph, add an entry with `kind: "photo"` and its author, licence and source URL, then point the article or format at it. Use only licences that allow commercial use (CC0, CC BY, CC BY-SA, Unsplash or Pexels licence), and keep the credit line.

## Content rules

- Product status is written as available. Payment features are described as depending on the integrations enabled for each event. Do not change payment wording without confirmation.
- No prices, metrics, testimonials, team biographies, certifications or audit claims. Pricing is discussed by enquiry.
- The three partner logos are shown as organisations trusted by Raffora so far, as supplied. Confirm each organisation is happy to appear before launch.
- Event displays are used with the captions the source images support. They are not endorsements.
- Contact details: phone +254 758 348 687, email hello@raffora.co.ke, social handle `raffora`.

## Checks

- `npm run typecheck` and `npm run build` pass.
- Headless Chromium over all 28 routes at 320, 375, 414, 768, 1024, 1280 and 1440 px: no horizontal overflow, no console errors, no failed requests, no broken images.
- Colour contrast computed from the rendered styles of every route, in light and dark themes: no failures.
- Interactions: Products and Solutions dropdowns (hover, click, Escape), theme toggle and persistence, search, mobile menu and accordions, scroll-to-top, contact form validation and draft, FAQ.
- Metadata: unique titles and descriptions, one H1 per page, canonical URLs, social images, structured data.
- Internal links: 32 targets checked, all resolve.
- Speed, measured on the local production build without network throttling: homepage first contentful paint 0.40 s, largest contentful paint 0.59 s on desktop and 0.51 s on mobile, layout shift 0.035 and 0.008.

Not yet done: Lighthouse on a throttled connection, real-device testing, manual screen-reader testing, and the Next 16 upgrade noted in CHECKLIST.md.
