# Raffora Public Website — Route Manifest and Page Briefs

<!-- Hallmark · macrostructure: route-specific-content-architecture · theme: raffora-warm-ivory-and-midnight · genre: editorial / modern-minimal
pre-emit critique: P5 H5 E5 S5 R5 V5
slop test: route coverage required
-->

## Source-of-truth rule

The repository's actual `sitemap.xml` is authoritative. This manifest records the 24 routes in the saved Raffora page-flow specification. Reconcile the actual sitemap against this list before coding. Do not change route slugs without explicit approval.

Header and footer are inherited globally and are not repeated in these page briefs.

## Route inventory

| # | Route | Page |
|---:|---|---|
| 1 | `/` | Homepage |
| 2 | `/products/` | Products overview |
| 3 | `/solutions/` | Solutions overview |
| 4 | `/pricing/` | Pricing |
| 5 | `/about/` | About |
| 6 | `/contact/` | Contact |
| 7 | `/products/event-management/` | Event Management |
| 8 | `/products/ticketing-registration/` | Ticketing & Registration |
| 9 | `/products/fundraising/` | Fundraising |
| 10 | `/products/auctions/` | Auctions |
| 11 | `/products/raffles-prize-draws/` | Raffles & Prize Draws |
| 12 | `/products/audience-engagement/` | Audience Engagement |
| 13 | `/solutions/annual-general-meetings/` | Annual General Meetings |
| 14 | `/solutions/conferences-events/` | Conferences & Events |
| 15 | `/solutions/corporate-events/` | Corporate Events |
| 16 | `/solutions/fundraising-events/` | Fundraising Events |
| 17 | `/security/` | Security |
| 18 | `/blog/` | Blog index |
| 19 | `/blog/how-technology-is-transforming-event-management-in-africa/` | Event management in Africa |
| 20 | `/blog/beyond-ticketing-building-connected-event-experiences/` | Beyond ticketing |
| 21 | `/blog/a-practical-guide-to-digital-fundraising/` | Digital fundraising guide |
| 22 | `/blog/online-auctions-and-bidding-for-event-organisers/` | Online auctions and bidding |
| 23 | `/blog/making-annual-general-meetings-more-engaging/` | Engaging AGMs |
| 24 | `/blog/the-future-of-audience-engagement-at-hybrid-events/` | Hybrid audience engagement |

## Global page conventions

- One H1 per page.
- Page-specific title, description, canonical and Open Graph metadata.
- Use inherited header/footer.
- Each page needs one dominant CTA and a clear next step.
- Use approved facts only.
- Product status and payment readiness must be represented accurately.
- Product/solution pages cross-link contextually.
- Use breadcrumbs on product details, solution details and articles.
- All pages responsive, keyboard accessible and reduced-motion aware.

## Main marketing pages

### `/` — Homepage
**Objective:** Explain Raffora, establish credibility through real event evidence, and guide visitors into product or solution exploration.

Suggested rhythm:
1. Brand-led hero with a clear statement of the connected event platform; CTA to Explore Products and Talk to Our Team.
2. Real-world event evidence gallery using ACEA, Almasi and KAAO images with careful factual captions.
3. Connected event journey: plan → register → participate → engage → review.
4. Product ecosystem overview linking to all six product pages.
5. Event-format pathways linking to AGMs, conferences, corporate and fundraising events.
6. Product experience / demo-video placeholder. Label it “Product demo coming soon”.
7. Trust and security preview linking to `/security/`.
8. Editorial insight preview linking to three of the six articles.
9. Final conversion section with one primary CTA.

### `/products/` — Products overview
**Objective:** Explain the connected product ecosystem.
1. Platform positioning hero.
2. Ecosystem map showing the relationship between six capabilities.
3. Six product entries with purpose, relevant capabilities and detail links.
4. A worked event workflow using more than one capability.
5. Capability-to-event mapping.
6. Product demo placeholder.
7. FAQ and contact CTA.

### `/solutions/` — Solutions overview
**Objective:** Help visitors identify the event format closest to their needs.
1. Editorial hero about different event needs.
2. Four event-type pathways.
3. Common event lifecycle.
4. Capability-to-solution map.
5. Benefits of a connected event workflow, expressed without quantified claims.
6. FAQ and contact CTA.

### `/pricing/` — Pricing
**Objective:** Explain how to discuss or obtain pricing.
1. Hero describing a transparent pricing conversation.
2. Show only approved pricing plans. If not approved, use an enquiry-led layout.
3. Explain confirmed pricing factors only.
4. Clarify what is included and what needs discussion.
5. Onboarding/support description only if confirmed.
6. Pricing FAQ.
7. Request Pricing / Talk to Our Team CTA.
Never invent amounts, limits, transaction fees or SLAs.

### `/about/` — About Raffora
**Objective:** Explain brand purpose and product philosophy.
1. Brand story and positioning.
2. Why connected event experiences matter.
3. Operating principles: clarity, participation, trust, inclusion and thoughtful technology.
4. African foundation and international ambition, without stereotypes.
5. Show the product's real-world context using supplied evidence if appropriate.
6. Contact CTA.
Do not invent founder biographies, staff names, funding history or company milestones.

### `/contact/` — Contact
**Objective:** Make it easy to start a conversation.
1. Direct contact hero with a warm, confident tone.
2. unDraw illustration relevant to conversation/connection.
3. Contact form only if there is a real endpoint. Otherwise make it a labelled non-submitting prototype or provide a working mailto link.
4. Contact pathways and expected next step only where verified.
5. FAQ or enquiry-type guidance.
6. Closing CTA.
Do not invent email addresses, phone numbers, office locations or response-time promises.

## Product detail pages

All six pages must have distinct compositions and product-specific language. Do not simply duplicate a single template.

### `/products/event-management/`
**Narrative:** Event workspace and operational control.
1. Hero about bringing event planning and operations into a clear workspace.
2. Event lifecycle visual: setup → people → programme → event day → records.
3. Organiser workflow and operational capabilities.
4. Roles/team coordination only where implemented.
5. Realistic interface illustration, labelled illustrative if conceptual.
6. Related solutions: all four.
7. FAQ and contact CTA.

### `/products/ticketing-registration/`
**Narrative:** The attendee journey from registration to entry.
1. Hero about a clear attendee registration journey.
2. Registration-to-check-in timeline.
3. Registration forms, attendee records and ticket delivery only where implemented.
4. QR ticket/check-in visual only if implemented; otherwise mark as planned or omit.
5. Attendee communication and event-day entry considerations.
6. Related solutions: AGMs, conferences, corporate events.
7. FAQ and CTA.

### `/products/fundraising/`
**Narrative:** Participation and giving with clear organiser records.
1. Hero about making fundraising activities easier to organise and follow.
2. Fundraising journey: campaign/event setup → participation → contribution records → follow-up.
3. Fundraising formats and organiser workflows.
4. Transparency, recordkeeping and donor communication; avoid implying regulated payment capability.
5. Payment integrations are not live unless explicitly confirmed; do not claim live checkout.
6. Related solutions: Fundraising Events, AGMs and Corporate Events where relevant.
7. FAQ and CTA.

### `/products/auctions/`
**Narrative:** A structured bidding experience.
1. Hero about bringing auction activity into an event experience.
2. Auction journey: catalogue → item details → bidding → close → winner/fulfilment record.
3. Auction formats and bidding workflow; only claim features that exist.
4. Item/prize presentation and organiser oversight.
5. Do not imply payment collection or settlement is live.
6. Related solutions: Fundraising Events and relevant corporate/AGM contexts.
7. FAQ and CTA.

### `/products/raffles-prize-draws/`
**Narrative:** Transparent, well-presented prize draw operations.
1. Hero about organising prize draws as part of an event.
2. Draw workflow: eligibility/entries → prize setup → draw preparation → winner reveal → verification/records.
3. Use supplied KAAO and ACEA display evidence where appropriate.
4. Explain fairness, auditability and rules only to the extent actually implemented and tested.
5. Explicitly avoid casino/lottery visual clichés.
6. Legal note: organisers must ensure prize draws comply with applicable laws and event rules; obtain legal review.
7. FAQ and CTA.

### `/products/audience-engagement/`
**Narrative:** Participation during the event.
1. Hero about helping audiences take part, not just attend.
2. Interaction journey: prompt → participate → moderate → review.
3. Q&A, polls, surveys, feedback or other formats only if implemented; otherwise discuss as potential formats without claiming availability.
4. In-person/hybrid considerations.
5. Product display visual or demo placeholder.
6. Related solutions: AGMs, conferences and corporate events.
7. FAQ and CTA.

## Solution detail pages

### `/solutions/annual-general-meetings/`
**Narrative:** A structured AGM participant journey.
1. Hero on clear AGM event operations and participant experience.
2. Before the meeting: notices, registration and attendee preparation (do not imply statutory notice generation unless implemented).
3. During the meeting: event coordination and engagement.
4. Prize draw/fundraising only as optional event activities.
5. After the meeting: attendance records, feedback and event reports.
6. Governance boundary: do not imply Raffora replaces formal voting, proxies, quorum, resolutions or statutory records.
7. Related products and CTA.

### `/solutions/conferences-events/`
**Narrative:** The attendee journey across a programme.
1. Hero on coordinating conference participation.
2. Before event: registration and attendee preparation.
3. During event: session participation and engagement.
4. Sponsor/partner visibility only where the product supports it.
5. After event: feedback and records.
6. Related products and CTA.

### `/solutions/corporate-events/`
**Narrative:** A coordinated experience for internal and external corporate events.
1. Hero on planning and engagement across corporate gatherings.
2. Event setup and stakeholder coordination.
3. Registration and attendee experience.
4. Live engagement, recognition or prize activities where relevant.
5. Post-event reporting and follow-up.
6. Related products and CTA.

### `/solutions/fundraising-events/`
**Narrative:** A fundraising event that connects participation and contribution.
1. Hero on bringing fundraising activities into the event experience.
2. Campaign/event setup and purpose.
3. Participation pathways: giving, auction or prize draw where lawful and supported.
4. Sponsor and donor visibility where supported.
5. Records, acknowledgement and follow-up.
6. Payment status qualification: do not represent gateways or checkout as live.
7. Related products and CTA.

## Security page

### `/security/`
**Objective:** Explain trust and operational safeguards without overclaiming.
1. Security-focused hero with a restrained unDraw or abstract diagram.
2. Organisation separation and access model only if implemented.
3. Authentication and role controls only if implemented.
4. Data handling and retention policy only if confirmed.
5. Application security and infrastructure statements only when verified.
6. Operational records/auditability only where implemented.
7. FAQ and contact CTA.
Do not claim certifications, compliance status, encryption details, uptime guarantees or independent audits without evidence.

## Blog index

### `/blog/`
**Objective:** Help visitors discover practical event technology insights.
1. Editorial hero introducing Raffora Insights.
2. Featured article layout with a distinctive composition.
3. Six-article listing with categories, excerpts and dates only if publication dates are confirmed.
4. Topic filters only if functional.
5. Contextual CTA to relevant product/solution pages.
6. Newsletter form only if a real service/endpoint exists.

## Blog articles

All articles need a complete editorial structure, accurate practical guidance, internal links and a contextual CTA. Do not invent research statistics or sources.

### `/blog/how-technology-is-transforming-event-management-in-africa/`
1. Opening: event operations across planning, registration, communication and event-day coordination.
2. Explain common fragmentation challenges without claiming they affect every organiser.
3. Discuss mobile access, digital registration, data quality and coordination.
4. Consider connectivity, accessibility and local operating context.
5. Explain how connected platforms can support workflows without claiming guaranteed results.
6. Practical event-technology readiness checklist.
7. Conclusion and CTA to Event Management / Solutions.
8. Related articles: Beyond Ticketing; Hybrid Engagement.

### `/blog/beyond-ticketing-building-connected-event-experiences/`
1. Opening: a ticket is one part of an event journey.
2. Map attendee journey from discovery through registration, participation and follow-up.
3. Explain how registration connects with programme, communication and engagement.
4. Discuss event-day access and support.
5. Post-event feedback and records.
6. Practical connected-event checklist.
7. CTA to Ticketing & Registration and Event Management.
8. Related articles: Event Management in Africa; Hybrid Engagement.

### `/blog/a-practical-guide-to-digital-fundraising/`
1. Opening: define fundraising objective and audience.
2. Choose a format and explain its suitability.
3. Prepare the event/campaign and communicate purpose.
4. Plan participation, acknowledgement and recordkeeping.
5. Discuss payment processing as a separate integration dependency; do not claim Raffora payments are live.
6. Transparency, privacy and legal considerations.
7. Fundraising event checklist.
8. CTA to Fundraising and Fundraising Events.
9. Related articles: Online Auctions; Engaging AGMs.

### `/blog/online-auctions-and-bidding-for-event-organisers/`
1. Opening: when an auction may fit an event.
2. Prepare items, descriptions, donors and rules.
3. Choose a bidding format and communicate it clearly.
4. Manage participation and closing.
5. Record winning bids and organise fulfilment.
6. Explain payment settlement as a separate dependency; do not imply live processing.
7. Organiser checklist.
8. CTA to Auctions.
9. Related articles: Digital Fundraising; Fundraising Events.

### `/blog/making-annual-general-meetings-more-engaging/`
1. Opening: an AGM requires procedural discipline and a considered participant experience.
2. Before: attendee information, registration, accessibility and preparation.
3. During: clear programme, moderation, questions and engagement.
4. Explain the boundary between engagement and formal governance.
5. After: attendance, feedback, action items and record retention.
6. AGM organiser checklist.
7. CTA to Annual General Meetings.
8. Related articles: Beyond Ticketing; Event Management in Africa.

### `/blog/the-future-of-audience-engagement-at-hybrid-events/`
1. Opening: hybrid events require deliberate participation design.
2. Understand in-person and remote audience constraints.
3. Design interaction before selecting tools.
4. Discuss Q&A, polls, surveys, feedback and moderation as event practices; distinguish from implemented Raffora features.
5. Accessibility, inclusion and connectivity.
6. Testing and fallback planning.
7. Practical hybrid engagement checklist.
8. CTA to Audience Engagement and Conferences & Events.
9. Related articles: Beyond Ticketing; Event Management in Africa.

## Internal linking rules

- Homepage → Products, Solutions, Pricing, About, Contact, Blog.
- Products overview → all six product pages and relevant solutions.
- Event Management → all four solutions.
- Ticketing → AGMs, Conferences, Corporate Events.
- Fundraising → Fundraising Events and relevant AGM/corporate use cases.
- Auctions → Fundraising Events and relevant corporate/AGM contexts.
- Raffles → relevant AGM, corporate and fundraising contexts, with legal caveat.
- Audience Engagement → AGMs, Conferences, Corporate Events.
- Articles → their contextual product and solution pages plus related articles.
- Security → Contact.
- Pricing → Contact.
