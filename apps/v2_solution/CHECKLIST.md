# Launch checklist: status

Status key: **Done** (in the code and checked), **Partly** (done, with a gap noted), **Needs you** (depends on a decision or input from Raffora), **Backend** (belongs to the backend team, not this static site), **N/A** (does not apply to this site, reason given).

Checked on the production build: 27 public routes plus the 404 page, at 320, 375, 414, 768, 1024, 1280 and 1440 px, in light and dark themes.

## 1. Legal and privacy

| Item | Status | Notes |
|---|---|---|
| Privacy policy page | Done | `/privacy/`. Needs legal review, including the registered company name and address. |
| Terms and conditions page | Done | `/terms/`. Governing law is left to each agreement. Needs legal review. |
| Cookie policy | Done | `/cookies/`. The site sets no cookies. The theme choice is kept in local storage. |
| Cookie consent banner | N/A (for now) | No analytics, advertising or non-essential cookies are used, so no consent is needed. Add a banner before any are introduced. |
| Refund policy | N/A | The site takes no payments. Refund terms belong in each event's agreement. |
| Form consent checkboxes | Done | Required consent checkbox on the contact form, linked to the privacy policy. |
| Only collect necessary data | Done | Required fields are name, email, enquiry type and message. Everything else is optional. |
| Analytics and third-party embeds | Done | None. The built pages load nothing from third-party origins except the social profile links. |
| Business details visible | Needs you | Phone, email and social handles are shown. Registered name and address are not. Send them if you want them shown. |
| Remove fake reviews | Done | No testimonials, reviews or ratings are shown. |
| Remove unsupported claims | Done | Copy avoids certifications, guarantees and unverified figures. Payment features are stated as depending on enabled integrations. |
| Image copyright | Needs you | Confirm you may publish the three event displays. Terms say rights holders can ask for removal. |
| Local laws (data protection, consumer, e-commerce) | Partly | Privacy text refers to the Kenya Data Protection Act, 2019. This needs legal review. |
| Other legal risks audit | Not done | Recommended before launch. |

## 2. Security

| Item | Status | Notes |
|---|---|---|
| Keep secrets off the frontend | Done | No secrets in the code. Only public values are used (site URL, contact email). |
| Check env vars | Done | `.env.example` lists public values only. `.env*.local` is ignored by git. |
| Scan git for secrets | Partly | The site source was scanned for common secret patterns: none found. The wider repository history was not scanned. |
| Secure admin routes, authentication, per-user data, password hashing, database security | Backend | This site has no login, admin area or database. |
| Sanitise forms | Done | Form values are encoded into the email draft. Nothing is rendered as HTML. |
| Protect against XSS | Done | React escapes output. Structured data escapes `<`. A Content Security Policy is set. |
| Rate limiting and spam protection | N/A (now) | The form sends nothing to a server. Required when an endpoint is added. |
| CORS | N/A | The site makes no cross-origin requests. |
| Security headers | Done | HSTS, Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and COOP. Checked with curl. |
| Disable debug mode | Done | Production build. Framework header removed. |
| Update dependencies | Partly | `npm audit`: two findings through Next's bundled PostCSS (moderate and high). The only fix is a breaking upgrade to Next 16. Accepted for now: the advisories concern untrusted CSS and source maps, which this static site does not process at runtime. Plan the upgrade. |
| Exposed files | Done | `.env`, `package.json`, config and `.git` return 404. |
| Enforce HTTPS | Partly | HSTS header is set. The HTTP-to-HTTPS redirect must be configured where the site is hosted. |
| Full security audit | Not done | Recommended before launch. |

## 3. SEO and AI search

| Item | Status | Notes |
|---|---|---|
| Unique title and description per page | Done | Checked on all 27 pages: no duplicates. |
| One H1 per page, H1 differs from title | Done | Checked on all 27 pages. |
| Heading hierarchy | Done | Built into the components. |
| Answer search intent first | Done | Each page leads with a plain statement of what it covers. |
| TL;DR or key points | Partly | Articles have a standfirst. No separate key-points box. |
| CTA after first paragraph | Partly | Pages have a primary CTA in the hero. Articles place their CTA at the end. |
| Clean URL slugs | Done | Slugs follow `ROUTES.md`. |
| Canonical tags | Done | Every page has a canonical URL from `NEXT_PUBLIC_SITE_URL`. |
| Accidental noindex | Done | Indexable pages are `index, follow`. Only the 404 page is `noindex`. |
| sitemap.xml | Done | 27 URLs, generated from the route list. |
| robots.txt | Done | Allows all, points to the sitemap. Check again after launch. |
| llms.txt | Done | `/llms.txt`, generated from the same content. |
| Schema markup | Done | Organization, WebSite, BreadcrumbList, FAQPage, BlogPosting and Blog. Run Google's Rich Results test after deployment. |
| FAQ section and FAQ schema | Done | On the homepage and most content pages. |
| LocalBusiness schema | N/A | No business address has been provided. |
| Internal links and topic clusters | Done | Product, solution and article pages link to each other. |
| Broken links | Done | 31 internal targets checked: none fail. |
| Tables and lists per section | Partly | Not measured. The layout uses lists, cards and a status table. |
| Image file names | Partly | Existing names are descriptive. Not renamed. |
| Alt text | Done | Every informative image has alt text. Decorative icons are hidden from assistive technology. |
| og:image | Done | Branded 1200×630 image at `/opengraph-image/`, used by every page. |
| Updated dates | Partly | Legal pages show a last-updated date. Articles show no dates, because none are confirmed. |

## 4. Performance and accessibility

| Item | Status | Notes |
|---|---|---|
| Compress images | Partly | Images are served optimised by Next, in WebP or AVIF on demand. The 645 KB source is not pre-compressed. |
| Page speed and Core Web Vitals | Not done | No Lighthouse or PageSpeed run yet. |
| Mobile layout | Partly | Checked at seven widths in headless Chromium. Not tested on a real phone. |
| Colour contrast | Done | Automated check of all 27 pages in both themes: no failures. |
| Keyboard-friendly forms | Done | Labels, invalid-state marking and an error summary. Not tested by hand. |
| Clear button labels | Done | Buttons say what they do. |
| Skip to content link | Done | First tab stop, checked. |
| Mobile call button | Done | Floating Call and Email pill below 720 px. Checked. |

## 5. Core features and UX

| Item | Status | Notes |
|---|---|---|
| One clear call to action | Done | Each page has one primary action. |
| Site search | Done | Searches pages, products, solutions and insights in the browser. Checked. |
| Dark mode toggle | Done | Remembered in local storage. Checked. |
| Contact button | Done | In the header. |
| Sticky header | Done | |
| Mobile menu | Done | Escape closes it. Checked. |
| Loading animations | Done | Gentle entrance. Off with reduced motion. |
| Hover states | Done | |
| Progress bars | Done | Reading progress on articles, based on scroll position. The page scroll ring on the scroll-to-top control also shows progress. |
| Password toggle | N/A | There is no login. |
| Copy buttons | Done | Phone and email on the contact page and footer. Checked. |
| Back to top | Done | Round icon button with a progress ring; appears after 640 px of scrolling. Checked. |
| Confirm modals | N/A | Nothing is deleted or submitted to a server. |
| Share button | Done | Uses the device share sheet, or copies the link. |
| Print stylesheet | Done | Hides navigation and controls. Not checked on paper. |
| Form validation | Done | Checked. |
| Error states | Done | Checked. |
| Success states | Done | Says that an email draft is ready. Does not claim the message was sent. |
| Custom 404 | Done | |
| Favicon | Done | SVG and ICO. No separate Apple touch icon. |

## 6. Transitions

| Item | Status | Notes |
|---|---|---|
| Dark mode wipe | Done | Circular wipe from the toggle. Instant when the browser lacks the View Transitions API, or with reduced motion. |
| Number odometer | N/A | The site shows no figures to animate. |
| Text decode | Not done | Would hurt readability. Not used. |
| Drag lift | N/A | Nothing is draggable. |
| Avatar fan-out | N/A | No team avatars are shown. |
| Toast stack | N/A | The form uses an inline status instead. |
| Swipe actions | N/A | No lists to swipe. |
| Checkmark draw | Done | Checklist ticks draw as they scroll into view. Static with reduced motion. |
| Carousel depth | N/A | No carousel. |
| Delete collapse | N/A | Nothing is deleted. |

## Decisions and open items

1. **Product claims.** The site now describes all six capabilities as available, following your note that the backend team has built them. Please confirm these claims before launch: online payments, polls, Q&A and surveys, public registration, QR check-in, role-based access, organisation accounts, auction bidding, and campaign pages with pledge tracking. Payment wording stays conditional until you say which payment integrations are live.
2. **Social accounts.** Profile links are built from the handle `raffora` on Instagram, Facebook, X, LinkedIn, TikTok and YouTube. Confirm each account exists.
3. **Contact.** The form opens a pre-filled email to hello@raffora.co.ke. It sends nothing from the website. Connect a real endpoint later if you want messages stored.
4. **Legal review.** Privacy, terms and cookies text needs review. Retention periods and the governing law for agreements are not stated and need your decision.
5. **Mission and vision.** Not supplied. The About page uses the approved one-liner and the operating principles from the route brief. Confirm the principles.
6. **Team, pricing and articles.** No team section (no approved profiles). No prices (none approved). Articles show no publication dates (none confirmed).
7. **Photography.** The illustrations used for the formats and articles are original Raffora artwork, credited as such. No licensed photographs have been added: Unsplash blocks scripted access, and the Openverse search was rate-limited. Supply photos, or ask me to retry sourcing, and the credits page will list them.
8. **Dependency upgrade.** Next 16 is needed to clear the audit findings. It is a breaking change and needs its own pass.
