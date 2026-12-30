# Raffora — Asset Register and Usage Rules

<!-- Hallmark · macrostructure: evidence-and-media-plan · theme: raffora-warm-ivory-and-midnight · genre: editorial
pre-emit critique: P5 H5 E5 S5 R5 V5
slop test: asset provenance and usage verified
-->

## 1. Supplied assets

Copy the user-uploaded files into the repository using these target paths.

| Supplied file | Target path | Intended use | Notes |
|---|---|---|---|
| `logo.webp` | `public/brand/raffora-logo.webp` | Header, footer, brand moments | 632 × 255; preserve ratio and clear space |
| `ACEA_CHRISTMAS_RAFFLE_PARTY.webp` | `public/images/evidence/acea-christmas-raffle.webp` | Event evidence gallery / raffle product | 720 × 497; winner display visible |
| `ALMASI_END_OF_YEAR_PARTY.webp` | `public/images/evidence/almasi-awards.webp` | Event evidence / event closing display | 960 × 1280; portrait image |
| `KAAO_AGM_EVIDENCE.webp` | `public/images/evidence/kaao-agm-raffle.webp` | Event evidence gallery / raffle product | 2048 × 1365; winner display visible |

These are real user-provided images. Preserve the original source files. Generate optimised derivatives (WebP/AVIF sizes) for website delivery if appropriate.

## 2. Evidence caption rules

Supported descriptions:
- ACEA image: a Christmas raffle winner display showing ticket 290 and a Safaricom airtime prize worth KES 10,000.
- Almasi image: an Annual Awards Ceremony closing screen thanking attendees and stating that proceeds go to Skyward Foundation.
- KAAO image: a KAAO AGM 2026 raffle winner display showing ticket 29 and a Skyward ticket to Mombasa.

Do not infer:
- That the organisations formally endorse Raffora.
- A customer relationship, contract, commercial arrangement or testimonial.
- A performance outcome or total funds raised.
- A specific event date beyond what is visibly supported.
- That all product features shown in the wider image are current SaaS features.

Use neutral captions such as “Raffle winner display at an event” or “Event closing screen prepared for an awards ceremony”. Mention organisation/event names only as factual image context, not endorsements.

## 3. Website reference images

The user says additional website page design references are stored in `docs/images/` in their project. The Claude agent must:
1. Recursively list all files in `docs/images/`.
2. Inspect every image before designing.
3. Record the image dimensions and what it demonstrates.
4. Extract layout, typography, spacing, interaction and composition ideas.
5. Use them as inspiration, not pixel-perfect templates.
6. Never use a screenshot as a complete page background or substitute for real HTML components.
7. Do not copy another company's logo, proprietary assets or exact design.

If `docs/images/` does not exist or is empty, report that. Do not invent references.

## 4. unDraw illustrations

Source: `https://undraw.co/`

Use a small selection of relevant illustrations for:
- Contact and enquiry sections.
- About/brand narrative.
- Security/trust explanation.
- Selected solution pages where the real event images do not fit.

Download and store assets locally. Check current licence/attribution terms. Prefer SVG if sanitised and safe; otherwise use an optimised raster derivative. Recolour using approved Raffora tokens where permitted. Keep illustration style consistent and secondary to genuine event evidence.

Do not place an illustration in every section.

## 5. Demo video

The video is being prepared and is not supplied. Use a replaceable placeholder:
- No fake video URL.
- No fabricated thumbnail.
- No false playback interaction.
- No made-up duration or transcript.
- Copy: “A closer look at Raffora is coming soon.”
- Keep a clear component boundary so the real video can replace it later.

## 6. Asset performance

- Use `next/image` for local raster assets.
- Provide width/height or aspect ratio to avoid layout shift.
- Use descriptive filenames and alt text.
- Lazy-load below-the-fold imagery.
- Prioritise the logo and hero evidence only when they are above the fold.
- Avoid shipping oversized source files when optimised derivatives are available.
- Do not hotlink unDraw images at runtime.
