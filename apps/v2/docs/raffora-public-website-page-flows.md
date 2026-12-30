# Raffora Public Website — Detailed Page Flows

**Scope:** Static, investor-facing SaaS marketing website  
**Brand:** Raffora — *People. Moments. Possibilities.*  
**Source of truth:** The 24 public routes listed in `sitemap.xml`  
**Shared layout:** The global header/navigation and global footer are inherited by every page and are intentionally excluded from the page flows below.

---

## 1. Global page conventions

Apply these conventions consistently across all routes:

- **Page shell:** Render the inherited site header, page content described below, then the inherited footer. Do not recreate header or footer inside individual pages.
- **Visual system:** Use Raffora's established palette
- **Page hierarchy:** One clear H1 per page, meaningful H2/H3 section headings, concise copy, and a visible primary CTA.
- **Conversion path:** Every page should guide visitors to one relevant next action: explore a product, explore a solution, review pricing, contact the team, or get started.
- **Proof and metrics:** Use only real, approved customer logos, testimonials, partner names, certifications, usage figures, and performance statistics. Until verified, use product screenshots, workflow diagrams, feature explanations, or clearly labelled illustrations instead.
- **Product truth:** Do not advertise a capability as currently available unless it has been implemented and tested. Label planned capabilities as roadmap items or omit them from launch pages.
- **Payments:** Do not imply that Stripe, M-Pesa, or any payment gateway is live until the relevant integration is built, tested, and approved. Product pages can describe payment-related workflows as planned or dependent on enabled payment integrations.
- **Responsive behaviour:** Design every section for desktop, tablet, and mobile. Convert multi-column layouts into readable vertical stacks on small screens.
- **Accessibility:** Provide keyboard operation, visible focus states, descriptive link labels, sufficient colour contrast, accessible form labels, and useful alternative text for meaningful images.
- **SEO:** Give every route a unique title, meta description, canonical URL, Open Graph image, and indexable page content. Blog articles should also include Article structured data; the blog index should use appropriate collection/list markup.

## 2. Route inventory

| # | Route | Page type |
|---:|---|---|
| 1 | `/` | Homepage |
| 2 | `/products/` | Products overview |
| 3 | `/solutions/` | Solutions overview |
| 4 | `/pricing/` | Pricing |
| 5 | `/about/` | About Raffora |
| 6 | `/contact/` | Contact |
| 7 | `/products/event-management/` | Product detail |
| 8 | `/products/ticketing-registration/` | Product detail |
| 9 | `/products/fundraising/` | Product detail |
| 10 | `/products/auctions/` | Product detail |
| 11 | `/products/raffles-prize-draws/` | Product detail |
| 12 | `/products/audience-engagement/` | Product detail |
| 13 | `/solutions/annual-general-meetings/` | Solution detail |
| 14 | `/solutions/conferences-events/` | Solution detail |
| 15 | `/solutions/corporate-events/` | Solution detail |
| 16 | `/solutions/fundraising-events/` | Solution detail |
| 17 | `/security/` | Trust and security |
| 18 | `/blog/` | Blog index |
| 19 | `/blog/how-technology-is-transforming-event-management-in-africa/` | Blog article |
| 20 | `/blog/beyond-ticketing-building-connected-event-experiences/` | Blog article |
| 21 | `/blog/a-practical-guide-to-digital-fundraising/` | Blog article |
| 22 | `/blog/online-auctions-and-bidding-for-event-organisers/` | Blog article |
| 23 | `/blog/making-annual-general-meetings-more-engaging/` | Blog article |
| 24 | `/blog/the-future-of-audience-engagement-at-hybrid-events/` | Blog article |

---

# 3. Main marketing pages

## 3.1 Homepage — `/`

**Page objective:** Explain what Raffora is, communicate the breadth of the platform, and move prospective customers or investors into product exploration or a conversation with the team.

1. **Hero — Core positioning**
   - H1: A clear statement that Raffora brings event operations and audience engagement together in one platform.
   - Supporting copy: Explain the platform in one or two sentences: event management, ticketing and registration, fundraising, auctions, raffles/prize draws, and audience engagement.
   - Primary CTA: `Get Started` or `Talk to Our Team` depending on launch readiness.
   - Secondary CTA: `Explore the Platform` linking to `/products/`.
   - Visual: Product dashboard or composed interface mockup. Use realistic interface content; label any concept screens as illustrative.

2. **Capability strip — What Raffora brings together**
   - Display the six product capabilities as concise labels with icons.
   - Each item links to its dedicated product page.

3. **Platform overview — One connected event workspace**
   - Show how an organiser moves from event setup to registration, participation, live engagement, and post-event reporting.
   - Use a simple connected workflow or interface collage rather than unsupported performance claims.

4. **Product ecosystem — Explore the platform**
   - Six product cards: Event Management, Ticketing & Registration, Fundraising, Auctions, Raffles & Prize Draws, Audience Engagement.
   - Each card contains a short outcome-led description and `Explore product` link.

5. **How it works — From planning to post-event**
   - Step 1: Create an event and configure its workspace.
   - Step 2: Select the capabilities required for the event.
   - Step 3: Invite or register participants and prepare event activities.
   - Step 4: Manage event-day interactions and activities.
   - Step 5: Review outcomes, records, and reports.

6. **Solutions preview — Built for different event formats**
   - Feature Annual General Meetings, Conferences & Events, Corporate Events, and Fundraising Events.
   - Each tile links to the corresponding solution page.

7. **Product experience preview**
   - Show one or more dashboard, registration, event display, or reporting previews.
   - Briefly identify what the visitor is seeing; avoid implying unfinished screens are live functionality.

8. **Trust and security preview**
   - Introduce organisation workspaces, user roles, controlled access, and operational records where implemented.
   - Link to `/security/` for the full explanation.

9. **Insights preview**
   - Display three recent articles from the blog, with title, category, date, short excerpt, and `Read article` links.
   - Link to `/blog/` for all articles.

10. **Final CTA**
    - Reinforce the central value proposition.
    - Primary CTA: `Get Started` / `Talk to Our Team`.
    - Secondary link: `Explore Pricing`.

**Primary journey:** Homepage → Products or Solutions → Product/Solution detail → Pricing or Contact.

## 3.2 Products overview — `/products/`

**Page objective:** Present Raffora's six connected product capabilities and help visitors understand how they fit together.

1. **Hero — The Raffora platform**
   - H1 positioning Raffora as a connected event technology platform.
   - Supporting copy explaining that organisers can use the capabilities needed for their event.
   - CTA: `Talk to Our Team`; secondary CTA: `View Solutions`.

2. **Product ecosystem summary**
   - Explain the relationship between event setup, participant management, event activities, audience participation, and reporting.
   - Show a simple ecosystem diagram.

3. **Six product capability sections/cards**
   - Event Management → `/products/event-management/`.
   - Ticketing & Registration → `/products/ticketing-registration/`.
   - Fundraising → `/products/fundraising/`.
   - Auctions → `/products/auctions/`.
   - Raffles & Prize Draws → `/products/raffles-prize-draws/`.
   - Audience Engagement → `/products/audience-engagement/`.
   - Each card includes purpose, three to five key capabilities, a relevant visual, and a product detail link.

4. **How the products work together**
   - Walk through one example event using multiple capabilities.
   - Explain shared event context and organiser workflow without promising unimplemented integrations.

5. **Choose what your event needs**
   - Explain that capabilities can be used according to the event format and operational requirements.
   - Link to the four solution pages.

6. **Platform administration and oversight**
   - Introduce organisation workspaces, team permissions, event-level controls, and reporting where available.
   - Link to `/security/` for access and data-handling information.

7. **FAQ**
   - Are the products used separately or together?
   - Can an organisation run multiple events?
   - Can different team members have different permissions?
   - Which capabilities are available today?
   - How do we request a demonstration?

8. **Final CTA**
   - `Find the right setup for your events` → Contact or Get Started.

**Primary journey:** Products → Individual product page → Relevant solution → Contact/Pricing.

## 3.3 Solutions overview — `/solutions/`

**Page objective:** Help visitors identify the event type closest to their needs and show how Raffora supports its workflow.

1. **Hero — One platform, different event needs**
   - H1 focused on simplifying event planning, participation, and engagement.
   - CTA: `Explore Solutions` or `Talk to Our Team`.

2. **Solution selector**
   - Four prominent solution cards: Annual General Meetings, Conferences & Events, Corporate Events, Fundraising Events.
   - Each card names the main operational challenge and links to its detail page.

3. **Common event workflow**
   - Planning and event setup.
   - Registration and participant management.
   - Event-day coordination and audience interaction.
   - Fundraising, auction, or prize activities where relevant.
   - Post-event reporting and records.

4. **Map needs to platform capabilities**
   - Show which Raffora products are relevant to each event type.
   - Keep the matrix understandable and avoid suggesting that every event needs every product.

5. **Why use a connected platform**
   - Explain reduced tool fragmentation, clearer event operations, consistent participant experiences, and consolidated information as intended benefits—not quantified guarantees.

6. **FAQ**
   - Can Raffora support different event formats?
   - Can we select only the capabilities we need?
   - Can our team manage more than one event?
   - How can we discuss a specific event workflow?

7. **Final CTA**
   - `Discuss your event requirements` → `/contact/`.

**Primary journey:** Solutions → Relevant solution detail → Related product pages → Contact.

## 3.4 Pricing — `/pricing/`

**Page objective:** Explain how prospective customers can understand and obtain pricing without inventing unapproved prices or plan limits.

1. **Hero — Pricing that fits the event or organisation**
   - Explain the intended pricing basis, such as selected capabilities, event requirements, usage, or organisation needs—but publish only the model that has been decided.
   - CTA: `Request Pricing` / `Talk to Sales`.

2. **Pricing model or plan cards**
   - Present approved plans only. If the commercial model is not final, use clearly labelled `Contact us` / `Discuss your requirements` cards rather than fabricated prices.
   - For each plan, state the intended customer type, included capabilities, and support level only when confirmed.

3. **Feature comparison**
   - Compare products and limits using verified information.
   - Distinguish included features, optional add-ons, and roadmap items.
   - Do not publish unconfirmed attendee limits, event limits, storage limits, transaction fees, or support SLAs.

4. **What may affect the price**
   - Explain any approved pricing factors such as event scale, selected modules, support needs, or custom requirements.
   - Clearly state what is and is not included.

5. **Implementation and onboarding**
   - Describe the actual onboarding process, configuration, training, and support arrangements once established.

6. **Pricing FAQ**
   - Is pricing per event or per organisation?
   - Which products are included?
   - Are there setup or onboarding fees?
   - Can an organisation request a custom configuration?
   - How are payment processing costs handled? (Do not imply a payment integration is live; explain this only once the commercial and technical model is confirmed.)

7. **Final conversion section**
   - CTA: `Request a tailored quote` → `/contact/`.

**Primary journey:** Pricing → Plan/feature comparison → Pricing FAQ → Contact.

## 3.5 About — `/about/`

**Page objective:** Explain Raffora's purpose, the problem it addresses, its product philosophy, and the team or organisation behind it.

1. **Hero — Who Raffora is**
   - H1 introducing Raffora as an event technology platform.
   - Short mission statement and brand tagline.

2. **The problem**
   - Describe the friction caused by disconnected tools, manual coordination, fragmented participant information, and difficult event-day workflows.
   - Keep examples grounded and avoid unsupported market-size claims.

3. **The Raffora approach**
   - Explain the connected platform approach: event operations, participation, engagement, and reporting in one ecosystem.

4. **Mission, vision, and principles**
   - State the approved mission and vision.
   - Suggested principles to validate with the founders: simplicity, trust, inclusion, operational clarity, and continuous improvement.

5. **Why the platform is being built**
   - Explain the practical event-management needs that shaped the product.
   - Include the African market perspective without relying on stereotypes or implying that all African markets have identical needs.

6. **Product ecosystem preview**
   - Link to the six product pages.

7. **Team / leadership**
   - Include founder and team profiles only when names, roles, biographies, and photographs are approved.
   - If not ready, omit this section rather than inserting fictional people.

8. **Where Raffora is going**
   - Present approved product direction or roadmap themes. Clearly distinguish current capabilities from planned work.

9. **Final CTA**
   - `Let's build better event experiences` → `/contact/`.

**Primary journey:** About → Products → Contact.

## 3.6 Contact — `/contact/`

**Page objective:** Capture qualified product, sales, partnership, investor, and general enquiries.

1. **Hero — Start a conversation**
   - H1 inviting visitors to discuss their event or organisation's needs.
   - Supporting copy setting out the types of enquiries accepted.

2. **Enquiry type selector**
   - Options: Product demonstration, Pricing, Event requirement, Partnership, Investor enquiry, Support, General enquiry.
   - Route enquiries internally by category if a routing process exists.

3. **Contact form**
   - Required: Name, work email, enquiry type, message.
   - Optional: Organisation, role, phone number, event type, estimated event size, preferred contact method.
   - Include privacy notice/consent with a link to the privacy policy when published.
   - Validation: required fields, valid email, clear error messages, spam protection, and server-side validation.

4. **Direct contact information**
   - Display only monitored email addresses, telephone numbers, and office details that have been approved for public use.

5. **What happens next**
   - Explain the enquiry review process without promising an unconfirmed response time.

6. **Submission success state**
   - Confirm successful submission, show a reference number if implemented, and explain the next step.
   - Provide a link back to Products or Solutions.

7. **Submission error state**
   - Preserve entered data where possible and provide a clear retry path or alternative contact method.

**Primary journey:** Contact → Select enquiry type → Submit form → Confirmation.

---

# 4. Product detail pages

Use a consistent product-page structure: product-specific hero, problem, workflow, feature groups, user roles/use cases, product visual, related capabilities, FAQ, and CTA. Keep the content unique to each product rather than duplicating generic marketing copy.

## 4.1 Event Management — `/products/event-management/`

**Page objective:** Present Raffora's event workspace as the operational foundation for creating and managing an event.

1. **Hero**
   - H1: Manage the moving parts of your event from one organised workspace.
   - Explain event setup, team coordination, event information, and operational oversight.
   - CTA: `Discuss Event Management`; secondary: `Explore All Products`.
   - Visual: Event dashboard or event overview mockup.

2. **The organiser's challenge**
   - Describe scattered spreadsheets, disconnected communication, duplicated records, and limited visibility across the planning process.

3. **Event setup workflow**
   - Create an event workspace.
   - Enter event name, description, date, venue/location, branding, and relevant configuration.
   - Select the capabilities required for the event.
   - Assign team members and permissions.

4. **Event workspace capabilities**
   - Event profile and configuration.
   - Organiser/team management.
   - Event status and operational overview.
   - Centralised event information.
   - Links to registration, engagement, fundraising, auctions, or raffle modules where enabled.

5. **Before, during, and after the event**
   - Before: setup, planning, team access, and participant preparation.
   - During: event overview and access to operational tools.
   - After: records, activity history, and reports.

6. **Roles and collaboration**
   - Explain how owners, administrators, event managers, operators, and viewers may have different access, if the role model is implemented.

7. **Product visual / workflow walkthrough**
   - Show the event dashboard and the path from creating an event to managing its operations.

8. **Related Raffora capabilities**
   - Link to Ticketing & Registration, Audience Engagement, Fundraising, Auctions, and Raffles & Prize Draws.

9. **FAQ**
   - Can an organisation manage multiple events?
   - Can staff have different permissions?
   - Can one event use multiple Raffora products?
   - Can event information be exported?

10. **Final CTA**
    - `Plan your next event with Raffora` → Contact/Get Started.

## 4.2 Ticketing & Registration — `/products/ticketing-registration/`

**Page objective:** Explain how organisers can publish an event registration experience and manage attendee registration and entry.

1. **Hero**
   - H1 focused on making event registration and attendee management straightforward.
   - CTA: `Discuss Ticketing & Registration`.
   - Visual: Event registration page and digital ticket preview.

2. **Registration journey overview**
   - Organiser configures an event page.
   - Attendee reviews event information and submits registration.
   - System records attendee details and issues a registration confirmation/ticket according to the configured workflow.
   - Event team manages the attendee list and entry process.

3. **Event registration page**
   - Event details, date, venue, agenda summary, organiser information, registration form, and applicable terms.

4. **Registration and ticket configuration**
   - Ticket or registration categories.
   - Capacity or availability settings where supported.
   - Registration fields and attendee information.
   - Complimentary, invitation-based, or paid ticket categories only where the relevant functionality is available.
   - Do not imply online payment collection is active until a gateway is integrated.

5. **Attendee management**
   - Attendee list, search, filters, status, manual registration, and approved imports/exports.
   - Explain how organisers maintain accurate attendee records.

6. **Digital tickets and QR codes**
   - Show ticket identity, event details, attendee details, and QR code.
   - Explain ticket validation and duplicate-entry prevention only if implemented.

7. **Event-day check-in**
   - Explain the check-in workflow: locate/scan ticket, validate registration, mark attendance, and resolve exceptions.
   - Include a mobile scanning interface preview if available.

8. **Reporting and reconciliation of attendance**
   - Registration totals, ticket category counts, check-in status, and exportable attendee records where supported.

9. **Related capabilities**
   - Event Management, Audience Engagement, Fundraising.

10. **FAQ**
    - Can guests register without creating an account?
    - Can an organiser issue complimentary tickets?
    - Can tickets be scanned at entry?
    - Which payment options are supported? State availability accurately and do not advertise unbuilt integrations.

11. **Final CTA**
    - `Create a smoother registration experience` → Contact/Get Started.

## 4.3 Fundraising — `/products/fundraising/`

**Page objective:** Show how Raffora can support fundraising campaigns and event-based giving while being clear about the status of contribution collection and payment integrations.

1. **Hero**
   - H1 about bringing fundraising activity into the event experience.
   - CTA: `Discuss Fundraising`.
   - Visual: Campaign page, giving options, or fundraising progress interface.

2. **Fundraising challenges**
   - Disconnected donor records, unclear campaign progress, manual pledge tracking, and fragmented event activities.

3. **Campaign setup**
   - Create a fundraising campaign associated with an organisation or event.
   - Add campaign purpose, description, target, dates, imagery, and organiser details where supported.

4. **Ways to contribute**
   - Describe the contribution methods actually supported: online donations only after payment integration; pledges, commitments, offline contributions, or administrator-recorded donations where implemented.
   - Clearly distinguish a recorded pledge from a settled contribution.

5. **Supporter experience**
   - Campaign information, contribution selection, acknowledgement, and follow-up communication.
   - Do not show a working payment flow in screenshots if payment processing is not available.

6. **Fundraising progress and visibility**
   - Progress indicators, contribution records, donor/supporter list, and campaign status where supported.
   - Avoid displaying fictional totals as real performance.

7. **Donor and contribution management**
   - Explain record management, contribution status, notes, exports, and access permissions.
   - Include privacy and access considerations for donor information.

8. **Post-event reporting**
   - Summarise campaign activity, pledges, recorded contributions, and outcomes with clear status distinctions.

9. **Related capabilities**
   - Auctions, Raffles & Prize Draws, Event Management, Ticketing & Registration.

10. **FAQ**
    - Can fundraising be linked to an event?
    - Can organisers record offline contributions or pledges?
    - Can donors receive acknowledgements?
    - Which payment methods are currently available?

11. **Final CTA**
    - `Plan your fundraising experience` → Contact.

## 4.4 Auctions — `/products/auctions/`

**Page objective:** Explain the auction workflow from lot preparation through bidding, winner confirmation, and fulfilment records.

1. **Hero**
   - H1 focused on running organised, engaging event auctions.
   - CTA: `Discuss Auctions`.
   - Visual: Auction catalogue or live bid interface.

2. **Auction use cases**
   - Fundraising dinners, charity events, corporate events, and other organised events where auction activity is appropriate.

3. **Create an auction**
   - Associate the auction with an event.
   - Set auction title, description, opening/closing times, terms, and operating rules.

4. **Build the auction catalogue**
   - Add lots with title, description, images, donor/sponsor attribution, reference value where applicable, and lot status.
   - Explain review and publishing controls.

5. **Configure bidding rules**
   - Opening bid, minimum increments, closing time, eligibility, and any approved bidding restrictions.
   - Distinguish silent, live, or online auction formats based on actual product support.

6. **Bidder experience**
   - Browse lots, review details, submit bids, see permitted bid status, and receive relevant confirmations.
   - Explain identity and eligibility checks where implemented.

7. **Live auction oversight**
   - Show current lot status, bid history, closing status, and operator controls.
   - Include an event-screen view if available.

8. **Winner confirmation and fulfilment**
   - Record winning bidder, winning bid, award status, handover status, and follow-up notes.
   - Do not imply payment settlement is part of the platform until it is implemented.

9. **Reports and audit history**
   - Lot performance, bid activity, winner list, and exportable records.

10. **Related capabilities**
    - Fundraising, Event Management, Audience Engagement, Ticketing & Registration.

11. **FAQ**
    - Can an auction be linked to an event?
    - Can multiple lots be managed?
    - Can organisers set bidding increments and closing times?
    - How are winners and handovers recorded?

12. **Final CTA**
    - `Bring your auction into the event experience` → Contact.

## 4.5 Raffles & Prize Draws — `/products/raffles-prize-draws/`

**Page objective:** Present controlled, transparent event prize draws with clear rules, eligibility, operator controls, and auditable results.

1. **Hero**
   - H1 focused on managing engaging and well-governed prize draws.
   - CTA: `Discuss Raffles & Prize Draws`.
   - Visual: Prize configuration and live draw/projector interface.

2. **Use cases and responsible operation**
   - Explain appropriate event use cases such as attendee prize draws, sponsor giveaways, and other permitted promotional activities.
   - State that organisers are responsible for ensuring their activity complies with applicable laws, permits, event rules, and eligibility requirements.

3. **Create a draw**
   - Link the draw to an event.
   - Configure title, description, organiser, schedule, terms, and draw status.

4. **Participants and entries**
   - Add or import participants/entries using supported methods.
   - Explain ticket/entry references, duplicate checks, eligibility, and participant status.
   - Clearly distinguish registration from a paid raffle entry; do not imply payment collection is enabled.

5. **Prize configuration**
   - Add prize name, description, quantity, donor/sponsor, category, and optional display value.
   - Organise prizes into draw rounds or sequences.

6. **Draw rules and eligibility**
   - Configure eligibility, repeat-winner rules, exclusions, and other draw constraints.
   - Explain rule visibility and the point at which eligibility is locked or snapshotted.

7. **Live draw experience**
   - Explain operator controls, projector display, winner reveal, round progress, and event-screen presentation.
   - Include animation and sound only if supported and accessible controls are provided.

8. **Winner verification and redraw handling**
   - Record winner, prize, entry reference, verification status, redraw reason, and operator action.
   - Explain authorisation and logging for redraws or overrides.

9. **Prize claims and handover**
   - Track pending, verified, claimed, or other defined statuses.
   - Record handover details and exceptions.

10. **Transparency and audit trail**
    - Describe the draw record, event rules, timestamps, operator actions, and exportable results.
    - Do not claim cryptographic fairness or independent certification unless independently validated and implemented.

11. **Related capabilities**
    - Event Management, Ticketing & Registration, Fundraising, Audience Engagement.

12. **FAQ**
    - Can multiple draw rounds be configured?
    - Can participants be imported?
    - Can the draw appear on a projector?
    - Can organisers manage redraws and prize claims?
    - What legal requirements apply to a draw?

13. **Final CTA**
    - `Run a better-organised event prize draw` → Contact.

## 4.6 Audience Engagement — `/products/audience-engagement/`

**Page objective:** Show how organisers can make participants active contributors to the event experience, rather than passive attendees.

1. **Hero**
   - H1 focused on creating more interactive event experiences.
   - CTA: `Explore Audience Engagement` / `Talk to Our Team`.
   - Visual: Event display, audience interaction, or live results mockup.

2. **Engagement challenge**
   - Explain common issues: passive sessions, disconnected interaction tools, limited feedback, and difficulty capturing participant input.

3. **Engagement formats**
   - Present only implemented or committed features, such as live polls, Q&A, surveys, feedback, voting, or interactive displays.
   - Clearly label roadmap features if shown.

4. **Before the event**
   - Prepare questions, surveys, engagement activities, and session-related prompts where supported.

5. **During the event**
   - Present participant interactions, moderation, display of results, and operator controls.
   - Explain any access method such as QR code or event link if implemented.

6. **Moderation and event control**
   - Show how organisers manage submitted content, inappropriate responses, visibility, and the timing of activities.

7. **After the event**
   - Show feedback summaries, participation records, and exportable results where supported.

8. **Product visual / example session**
   - Walk through one interaction from attendee participation to display of results.

9. **Related capabilities**
   - Event Management, Ticketing & Registration, Raffles & Prize Draws.

10. **FAQ**
    - Can engagement activities be linked to sessions?
    - Can organisers moderate responses?
    - Can results be shown on a projector?
    - Can feedback be reviewed after the event?

11. **Final CTA**
    - `Make participation part of the experience` → Contact.

---

# 5. Solution detail pages

Each solution page should follow the event organiser's real workflow. The product mapping should show which Raffora capabilities are relevant, not force every module into every event.

## 5.1 Annual General Meetings — `/solutions/annual-general-meetings/`

**Page objective:** Demonstrate how Raffora can support the participant and operational journey around an AGM.

1. **Hero**
   - H1 about making AGM registration, participation, and event activities easier to coordinate.
   - CTA: `Discuss Your AGM`.
   - Visual: AGM event overview, registration, or attendee display.

2. **AGM coordination challenges**
   - Registration and attendee records.
   - Member/guest identification and attendance tracking.
   - Coordinating agenda-related engagement.
   - Managing sponsor activities, fundraising, or prize draws where appropriate.
   - Maintaining clear post-event records.

3. **Before the AGM**
   - Create AGM workspace and publish event information.
   - Configure registration categories and attendee fields.
   - Import or invite participants.
   - Assign event staff and access roles.
   - Prepare engagement activities and any approved draw/auction workflows.

4. **Registration and attendance**
   - Explain attendee registration, ticket/confirmation issuance, attendee list management, and check-in if implemented.

5. **During the AGM**
   - Explain event-day visibility, attendee check-in, audience interaction, live displays, and operational coordination.
   - Avoid implying formal voting, proxy, quorum, or statutory meeting functionality unless those features have been designed and validated.

6. **Engagement and event activities**
   - Show how audience engagement, fundraising, auctions, or prize draws can complement the AGM where appropriate.

7. **After the AGM**
   - Attendee records, activity results, prize/auction status, and event reports.

8. **Recommended Raffora products**
   - Event Management, Ticketing & Registration, Audience Engagement, with optional Fundraising, Auctions, and Raffles & Prize Draws.

9. **AGM workflow illustration**
   - Set up → Invite/register → Check in → Engage → Manage activities → Review records.

10. **FAQ**
    - Can an AGM use invitation-based registration?
    - Can different attendee categories be managed?
    - Can event staff have different permissions?
    - Does Raffora support formal electronic voting or quorum management? Answer accurately; do not imply these are supported unless built.

11. **Final CTA**
    - `Plan your next AGM with Raffora` → Contact.

## 5.2 Conferences & Events — `/solutions/conferences-events/`

**Page objective:** Show how Raffora supports the attendee journey and operations for conferences, seminars, workshops, and other organised events.

1. **Hero**
   - H1 around delivering well-organised conference and event experiences.
   - CTA: `Plan a Conference`.
   - Visual: Conference registration and event overview.

2. **Conference organiser challenges**
   - Managing registrations and attendee categories.
   - Communicating event details and changes.
   - Coordinating event staff and event-day check-in.
   - Keeping attendees involved during sessions.
   - Managing sponsor or fundraising activities.

3. **Build the event experience**
   - Create event profile, date, venue, description, and branding.
   - Configure registration and attendee information.
   - Present agenda/session information where supported.

4. **Registration and attendee journey**
   - Discover event → Register → Receive confirmation/ticket → Arrive → Check in → Participate.

5. **Event-day operations**
   - Staff access, attendee lookup, check-in, operational overview, and event display.

6. **Audience engagement**
   - Explain live Q&A, polls, surveys, feedback, or other implemented interaction formats.

7. **Sponsors and event activities**
   - Explain sponsor visibility, auction, fundraising, or prize-draw use cases only where those capabilities are supported.

8. **Post-event insights**
   - Registrations, attendance, engagement responses, and activity records.

9. **Recommended Raffora products**
   - Event Management, Ticketing & Registration, Audience Engagement, with optional Fundraising, Auctions, and Raffles & Prize Draws.

10. **FAQ**
    - Can the platform support different registration categories?
    - Can attendees receive digital tickets?
    - Can organisers manage check-in?
    - Can audience interaction be displayed during sessions?

11. **Final CTA**
    - `Create a connected conference experience` → Contact.

## 5.3 Corporate Events — `/solutions/corporate-events/`

**Page objective:** Position Raffora for internal and external corporate events that need organised registration, event coordination, and participant engagement.

1. **Hero**
   - H1 focused on coordinating corporate events with a connected event platform.
   - CTA: `Discuss a Corporate Event`.

2. **Corporate event formats**
   - Conferences, product launches, staff events, award ceremonies, client events, partner gatherings, and corporate celebrations.
   - Do not imply every format has a dedicated template unless it exists.

3. **Typical operational requirements**
   - Guest and attendee registration.
   - Invitations and attendee categories.
   - Staff roles and controlled access.
   - Event-day check-in and communication.
   - Audience participation and event activities.

4. **Plan and configure**
   - Create event workspace, configure event details, register guests, and assign team responsibilities.

5. **Deliver the event**
   - Manage attendee arrival, display event information, run engagement activities, and coordinate event operators.

6. **Extend the experience**
   - Feature polls, Q&A, fundraising, auctions, or prize draws where relevant and supported.

7. **Review outcomes**
   - Attendance, engagement, event activity, and operational records.

8. **Recommended Raffora products**
   - Event Management, Ticketing & Registration, Audience Engagement; optional Auctions and Raffles & Prize Draws.

9. **FAQ**
   - Can a company manage separate events or teams?
   - Can registration be invitation-only?
   - Can staff access be controlled?
   - Can event activities be configured for different audiences?

10. **Final CTA**
    - `Coordinate your next corporate event` → Contact.

## 5.4 Fundraising Events — `/solutions/fundraising-events/`

**Page objective:** Show how event organisers can combine event operations with fundraising, auctions, and prize activities while tracking activity transparently.

1. **Hero**
   - H1 focused on bringing event experiences and fundraising activity together.
   - CTA: `Plan a Fundraising Event`.
   - Visual: Fundraising event page, campaign progress, or auction catalogue.

2. **Fundraising event challenges**
   - Managing attendees and supporters.
   - Coordinating multiple fundraising activities.
   - Keeping donation, pledge, bid, and prize records distinct.
   - Providing visibility into event activity and outcomes.

3. **Set up the fundraising event**
   - Create event workspace and event information.
   - Configure registration and supporter categories.
   - Assign staff and roles.

4. **Create fundraising activities**
   - Campaigns and contribution records.
   - Auction catalogue and bids.
   - Raffles or prize draws where lawful and appropriate.
   - Clearly distinguish implemented capabilities from future or payment-dependent workflows.

5. **Supporter and attendee experience**
   - Discover event, register, learn about the cause, participate in activities, and receive appropriate acknowledgements.

6. **Event-day operations**
   - Attendee check-in, event display, auction/draw operation, and staff coordination.

7. **Track outcomes**
   - Attendance, pledges, recorded contributions, auction results, draw outcomes, and claims/fulfilment.
   - Do not aggregate unlike values into a single fundraising total without explaining the status and calculation.

8. **Governance and records**
   - Role access, activity history, exportable records, and clear status definitions.

9. **Recommended Raffora products**
   - Event Management, Fundraising, Auctions, Raffles & Prize Draws, Ticketing & Registration, Audience Engagement.

10. **FAQ**
    - Can one event include multiple fundraising activities?
    - Can pledges and received contributions be tracked separately?
    - Can auction and prize-draw results be recorded?
    - Which payment options are live? Answer based on deployed integrations only.

11. **Final CTA**
    - `Bring your fundraising event together with Raffora` → Contact.

---

# 6. Trust and security page

## 6.1 Security — `/security/`

**Page objective:** Give prospective customers, partners, and investors a clear, factual explanation of how Raffora approaches application security, organisation data, access control, and operational reliability.

1. **Hero — Security and trust**
   - H1 focused on protecting event operations and organisational information.
   - Short statement about security principles; do not claim certification or compliance status without evidence.

2. **Security principles overview**
   - Least-privilege access.
   - Organisation-level data separation.
   - Secure application configuration.
   - Controlled handling of sensitive information.
   - Traceable administrative activity.

3. **Organisation isolation and access control**
   - Explain how organisations/workspaces are separated.
   - Explain roles and permissions for owners, administrators, event managers, operators, and other supported roles.
   - Describe how access is granted, changed, and revoked.

4. **Data protection**
   - Describe actual controls for data in transit and at rest.
   - State hosting region, encryption approach, and data retention practices only when confirmed.
   - Explain how personal information is collected, used, accessed, and retained; link to the privacy policy when published.

5. **Authentication and account security**
   - Describe implemented password policies, session management, MFA, social login, account recovery, and administrative controls accurately.

6. **Application and infrastructure security**
   - Explain actual practices such as dependency updates, secrets management, environment separation, firewall/WAF configuration, access restrictions, and secure deployment.

7. **Auditability and operational records**
   - Explain logging of relevant administrative and event activities.
   - Distinguish application logs from immutable or tamper-evident audit records; use the latter terms only if technically implemented and tested.

8. **Backups and recovery**
   - Describe backup frequency, retention, restoration testing, recovery objectives, and responsibilities only once established.

9. **Third-party services and integrations**
   - Identify categories of processors or integrations actually used.
   - Explain that third-party provider security and availability are subject to their own terms and controls.

10. **Responsible disclosure / security contact**
    - Provide a monitored security contact or disclosure process only when one exists.

11. **Security FAQ**
    - How is organisation data separated?
    - How are user permissions managed?
    - Is data encrypted?
    - How are backups handled?
    - Does Raffora hold security certifications? Answer directly and accurately.

12. **Final CTA**
    - `Have a security or compliance question?` → Contact.

**Important publication rule:** Do not state that Raffora is ISO 27001 certified, SOC 2 compliant, GDPR certified, PCI DSS compliant, or independently audited unless the relevant scope and evidence have been verified. Do not make absolute claims such as “100% secure.”

---

# 7. Blog index and article pages

## 7.1 Blog index — `/blog/`

**Page objective:** Establish Raffora's knowledge hub and help visitors discover useful material about event technology, fundraising, auctions, and audience engagement.

1. **Hero — Insights and perspectives**
   - H1: Raffora Insights or an equivalent editorial heading.
   - Supporting line describing the topics covered.

2. **Featured article**
   - Highlight one article with title, category, date, excerpt, image, and `Read article` link.
   - Rotate the featured article as the editorial library grows.

3. **Article listing**
   - Display all six launch articles as cards.
   - Each card: category, title, short excerpt, publication date, estimated reading time, image, and link.

4. **Category navigation**
   - Suggested categories: Event Technology, Ticketing & Registration, Fundraising, Auctions, AGMs, Audience Engagement.
   - Only show filters that correspond to actual tagged content.

5. **Pagination or load-more behaviour**
   - For six articles, a simple listing may be sufficient at launch.
   - Add pagination only when the article library grows enough to justify it.

6. **Newsletter or updates CTA**
   - Include only if a mailing list workflow, consent handling, and privacy notice are implemented.
   - Otherwise use a `Talk to Raffora` or `Explore Products` CTA.

7. **Related product CTA**
   - Connect editorial topics to relevant product pages without making every article read like an advertisement.

**Primary journey:** Blog index → Article → Relevant product/solution → Contact.

## 7.2 Article template shared by all six articles

Use the following structure for each article, then apply the unique editorial outline specified below:

1. Breadcrumb: Home → Blog → Article title.
2. Category, publication date, updated date if applicable, and estimated reading time.
3. Article H1 and concise standfirst/deck.
4. Hero image with descriptive alt text and appropriate image credit where required.
5. Short opening that establishes the reader's problem or question.
6. Optional table of contents for longer articles.
7. Main article sections using descriptive H2/H3 headings, examples, and practical recommendations.
8. Pull quote, diagram, checklist, or data visual only where it adds value and can be substantiated.
9. Practical takeaways or implementation checklist.
10. Contextual Raffora CTA related to the topic.
11. Related articles: two or three links to other blog posts.
12. Author/editor attribution only when the author is real and approved.
13. Article structured data, canonical URL, Open Graph metadata, and social sharing metadata.

Do not invent research findings, market statistics, expert quotations, author credentials, or citations. Cite primary sources when an article makes factual claims that need evidence.

## 7.3 Article: How Technology Is Transforming Event Management in Africa

**Route:** `/blog/how-technology-is-transforming-event-management-in-africa/`  
**Editorial objective:** Explain how digital tools can improve the planning and delivery of events across varied African markets, while acknowledging differences in infrastructure, connectivity, budgets, and event formats.

1. **Opening:** Event organisers often coordinate registrations, communications, suppliers, attendees, and event-day activities across separate tools and manual processes.
2. **The changing event-management landscape:** Discuss digital registration, centralised event information, attendee communication, check-in, audience participation, and reporting.
3. **From disconnected tools to connected workflows:** Explain why connecting event activities can reduce repetitive administration and improve operational visibility.
4. **Designing for diverse African contexts:** Address device access, connectivity constraints, language, local payment expectations, data protection, and differences between markets without generalising the continent.
5. **The role of event data:** Explain how accurate registration and attendance data can support planning and post-event review.
6. **Practical adoption framework:** Start with the event workflow; identify friction points; select tools; train the team; test connectivity and event-day processes; review outcomes.
7. **Common implementation mistakes:** Overcomplicating registration, failing to test check-in, collecting unnecessary personal data, and relying on untested connectivity.
8. **Conclusion:** Technology should support the event experience and organiser workflow, not add complexity.
9. **Contextual CTA:** Explore Raffora's Event Management and Ticketing & Registration products.
10. **Related articles:** Beyond Ticketing; Future of Audience Engagement at Hybrid Events.

## 7.4 Article: Beyond Ticketing: Building Connected Event Experiences

**Route:** `/blog/beyond-ticketing-building-connected-event-experiences/`  
**Editorial objective:** Show why registration and ticket issuance are only one part of the attendee journey.

1. **Opening:** A ticket confirms access, but a successful event experience begins earlier and continues after entry.
2. **The full attendee journey:** Discovery, registration, confirmation, preparation, arrival, check-in, participation, follow-up.
3. **What happens when systems are disconnected:** Repeated data entry, inconsistent attendee information, communication gaps, and fragmented reporting.
4. **Connect registration to event operations:** Explain how attendee categories, ticket records, check-in, and event information can work together.
5. **Connect event entry to engagement:** Show how polls, Q&A, feedback, event displays, fundraising, or other relevant activities can form part of the experience.
6. **The importance of useful event data:** Explain what organisers can learn from registrations, attendance, and engagement records.
7. **A practical connected-event checklist:** Map the attendee journey; define required data; test ticket delivery; test check-in; plan event interaction; review post-event records.
8. **Conclusion:** Ticketing is a foundation, not the entire event experience.
9. **Contextual CTA:** Explore Ticketing & Registration and Audience Engagement.
10. **Related articles:** Event Management in Africa; Future of Audience Engagement at Hybrid Events.

## 7.5 Article: A Practical Guide to Digital Fundraising

**Route:** `/blog/a-practical-guide-to-digital-fundraising/`  
**Editorial objective:** Provide a practical framework for planning and managing a digital fundraising campaign or event.

1. **Opening:** Digital fundraising requires more than a donation page; it needs a clear purpose, supporter journey, operational ownership, and transparent records.
2. **Define the fundraising objective:** State the cause, target, intended use of funds, campaign duration, and accountable organisation.
3. **Choose the campaign format:** Standalone campaign, fundraising event, auction, pledge drive, or a combination where appropriate.
4. **Design the supporter journey:** Discover the cause, understand the request, choose how to participate, receive acknowledgement, and stay informed.
5. **Select the right digital tools:** Campaign page, contribution records, supporter management, communications, reporting, and access controls.
6. **Plan contribution operations:** Explain online payment processing, offline contribution recording, pledges, receipts, and reconciliation as separate workflows. Do not imply a gateway is available unless it is.
7. **Build trust and transparency:** Clear campaign information, privacy, responsible communication, accurate progress reporting, and appropriate financial governance.
8. **Promote the campaign:** Email, social channels, event communities, partners, and relevant follow-up.
9. **Measure and report:** Distinguish pledges, initiated contributions, received funds, refunds, and net proceeds.
10. **Practical launch checklist:** Objective; budget; campaign page; contribution methods; data fields; permissions; communications; reporting; post-campaign review.
11. **Conclusion:** Trustworthy fundraising combines a clear purpose, a usable supporter experience, and reliable records.
12. **Contextual CTA:** Explore Raffora Fundraising and Fundraising Events.
13. **Related articles:** Online Auctions; Beyond Ticketing.

## 7.6 Article: Online Auctions and Bidding for Event Organisers

**Route:** `/blog/online-auctions-and-bidding-for-event-organisers/`  
**Editorial objective:** Explain how event organisers can plan and operate a structured auction, from catalogue creation to winner handover.

1. **Opening:** An auction can add participation and fundraising activity to an event, but it requires clear rules and careful administration.
2. **Choose the auction format:** Silent, live, or online auction; describe the operational differences and suitability without promising Raffora supports formats it does not.
3. **Prepare the catalogue:** Lot descriptions, images, donor information, restrictions, estimated values where relevant, and lot approval.
4. **Set transparent bidding rules:** Opening bids, increments, closing times, eligibility, bid validity, tie handling, and dispute process.
5. **Design the bidder experience:** Discovery, bidder identification, bid submission, status feedback, and clear closing information.
6. **Operate the auction:** Staff roles, monitoring, closing procedures, exception handling, and communication.
7. **Confirm winners and manage fulfilment:** Validate winning bids, contact winners, record collection/delivery, and document unresolved items.
8. **Track outcomes responsibly:** Distinguish winning bids from payments received and net funds raised.
9. **Common mistakes:** Incomplete lot descriptions, unclear rules, poor timing, insufficient staff training, and weak fulfilment records.
10. **Auction organiser checklist:** Catalogue; rules; schedule; bidder access; staff; communications; close process; handover; reporting.
11. **Conclusion:** Good auction operations depend on preparation, transparency, and reliable records.
12. **Contextual CTA:** Explore Raffora Auctions and Fundraising.
13. **Related articles:** Practical Guide to Digital Fundraising; Event Management in Africa.

## 7.7 Article: Making Annual General Meetings More Engaging

**Route:** `/blog/making-annual-general-meetings-more-engaging/`  
**Editorial objective:** Share practical ways to improve the participant experience and operational coordination of AGMs without confusing engagement tools with formal governance requirements.

1. **Opening:** AGMs have formal responsibilities, but the participant experience and event operations can still be planned thoughtfully.
2. **Start before the meeting:** Clear notices, event information, registration instructions, accessibility details, and attendee communication.
3. **Simplify registration and arrival:** Participant categories, accurate attendee lists, check-in preparation, and clear support processes.
4. **Make the agenda easier to follow:** Communicate session order, breaks, speakers, and relevant documents where appropriate.
5. **Encourage appropriate participation:** Moderated Q&A, feedback, surveys, and structured audience interaction where permitted by meeting rules.
6. **Use event technology carefully:** Explain the role of registration, attendee management, live displays, and interaction tools.
7. **Preserve governance boundaries:** Formal voting, proxies, quorum, resolutions, and statutory records must follow the organisation's governing documents and applicable law. Do not imply general engagement features replace validated meeting-governance processes.
8. **After the AGM:** Attendance records, feedback, action items, event reports, and appropriate record retention.
9. **AGM organiser checklist:** Notice; registration; attendee list; staff roles; agenda; accessibility; interaction plan; check-in test; records; follow-up.
10. **Conclusion:** A well-run AGM combines procedural discipline with a considered participant experience.
11. **Contextual CTA:** Explore Raffora's Annual General Meetings solution.
12. **Related articles:** Beyond Ticketing; Event Management in Africa.

## 7.8 Article: The Future of Audience Engagement at Hybrid Events

**Route:** `/blog/the-future-of-audience-engagement-at-hybrid-events/`  
**Editorial objective:** Explore how organisers can create meaningful participation for both in-person and remote attendees.

1. **Opening:** Hybrid events need more than a physical room and a livestream; they need deliberate participation design.
2. **Understand the two audiences:** Consider access, device use, connectivity, time zones, accessibility, and the different constraints of remote and in-person participants.
3. **Design interaction before choosing tools:** Set a clear purpose for each engagement activity and decide how both audiences can contribute.
4. **Potential engagement formats:** Moderated Q&A, polls, surveys, feedback, chat, and session prompts—distinguish proven product features from general industry practices.
5. **Moderation and inclusion:** Prevent remote participants from being sidelined; provide clear participation rules; moderate content; offer accessible alternatives.
6. **Technology and event operations:** Discuss links, QR access, screens, staff responsibilities, connectivity testing, and fallback plans.
7. **Measure engagement thoughtfully:** Consider participation rate, response quality, questions addressed, and post-event feedback; avoid treating clicks alone as meaningful engagement.
8. **Common hybrid-event mistakes:** Separate experiences for each audience, poor audio, unclear interaction instructions, unmoderated channels, and no contingency plan.
9. **Hybrid engagement checklist:** Audience map; engagement goals; tools; moderation; accessibility; testing; fallback; reporting.
10. **Conclusion:** Hybrid engagement succeeds when both audiences are intentionally included in the event design.
11. **Contextual CTA:** Explore Raffora Audience Engagement and Conferences & Events.
12. **Related articles:** Beyond Ticketing; Event Management in Africa.

---

# 8. Cross-page journeys and linking rules

## 8.1 Main conversion journeys

- **First-time visitor:** Homepage → Products → Product detail → Contact or Pricing.
- **Event organiser:** Homepage/Solutions → Relevant solution → Relevant product pages → Contact.
- **Commercial evaluator:** Homepage → Products → Pricing → Contact.
- **Trust-focused evaluator:** Product or Pricing → Security → Contact.
- **Investor or partner:** About → Products → Solutions → Contact.
- **Research-led visitor:** Blog article → Related article → Relevant product/solution → Contact.

## 8.2 Product-to-solution cross-linking

- Event Management links to all four solution pages.
- Ticketing & Registration links to AGMs, Conferences & Events, and Corporate Events.
- Fundraising links to Fundraising Events and relevant AGM/corporate use cases.
- Auctions links to Fundraising Events and relevant corporate/AGM use cases.
- Raffles & Prize Draws links to relevant AGM, corporate, and fundraising use cases where lawful and appropriate.
- Audience Engagement links to AGMs, Conferences & Events, and Corporate Events.

## 8.3 CTA hierarchy

Use a consistent CTA vocabulary across the site:

- **Primary commercial CTA:** `Get Started`, `Request a Demo`, or `Talk to Our Team`—select one primary wording based on the actual onboarding model.
- **Secondary CTA:** `Explore Products`, `View Solutions`, or `See How It Works`.
- **Product CTA:** `Explore [Product]` or `Discuss [Product]`.
- **Solution CTA:** `Plan Your [Event Type] with Raffora`.
- **Editorial CTA:** A contextual link to the most relevant product or solution, followed by a softer contact CTA.

Do not use multiple competing primary buttons in the same section.

# 9. Content and implementation handoff checklist

## Information architecture

- [ ] All 24 routes in the sitemap have a corresponding page.
- [ ] The inherited global header and footer are used on every route and are not duplicated in page components.
- [ ] Breadcrumbs are added to product detail, solution detail, and article pages where appropriate.
- [ ] All internal links resolve to the canonical route with consistent trailing-slash behaviour.
- [ ] A useful 404 page exists, even though it is not part of the sitemap.

## Content readiness

- [ ] Every page has one unique H1 and a clear objective.
- [ ] Product descriptions accurately distinguish live features from roadmap features.
- [ ] Pricing, plan limits, service levels, and implementation commitments are approved before publication.
- [ ] No fabricated statistics, customer logos, testimonials, partner names, certifications, or team biographies appear.
- [ ] Security statements are reviewed against actual technical controls.
- [ ] Raffle/prize-draw and fundraising content includes appropriate legal, operational, and payment-status qualifications.
- [ ] All six blog articles have complete copy, approved images, sources where needed, publication dates, and editorial review.

## UI and interaction

- [ ] Product and solution cards link to the correct detail pages.
- [ ] Every CTA has a defined destination and working action.
- [ ] Contact form has client-side and server-side validation, success state, error state, and spam protection.
- [ ] Pricing enquiry actions lead to the intended contact flow.
- [ ] Blog cards, related articles, and breadcrumbs work.
- [ ] Mobile layouts, keyboard navigation, focus states, and image alt text are checked.

## SEO and release

- [ ] Unique title and meta description for all 24 routes.
- [ ] Canonical URL for every indexable page.
- [ ] Open Graph and social preview metadata configured.
- [ ] XML sitemap contains only canonical, publicly accessible URLs that should be indexed.
- [ ] `robots.txt` references the production sitemap URL.
- [ ] Blog article structured data validates.
- [ ] No staging, dashboard, login, or private application routes are included in the public sitemap.
- [ ] Broken links, missing images, and browser-console errors are checked before release.

---

## 10. Final page build order

Suggested build sequence for a coherent first release:

1. Homepage.
2. Products overview and six product detail pages.
3. Solutions overview and four solution detail pages.
4. Pricing.
5. About and Contact.
6. Security.
7. Blog index and the six article pages.
8. SEO metadata, sitemap, responsive QA, accessibility QA, and final content review.

This order establishes the main value proposition and conversion paths first, then completes supporting trust and editorial content.
