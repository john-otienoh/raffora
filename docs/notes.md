# **KAAO AGM Raffle: Existing Features and Full-Stack Platform Roadmap**

I have reviewed the uploaded **KAAO 59th AGM Raffle.html** file, including its JavaScript functionality, data handling, draw engine, projector display and administrative interface.

My assessment is that this is already a substantial raffle management application, not simply a random winner selector. It has most of the functionality needed to operate a professional raffle during an AGM, conference, corporate event or awards ceremony.

However, it is currently closer to a **client-side raffle management application with optional cloud persistence** than a fully developed multi-company SaaS platform.

The opportunity is to turn it into a platform where KAAO, other associations, corporates, event organisers, hotels and conference organisers can register their organisations, create events, manage participants and prizes, and run independently branded raffles.

# **1. Existing features in the HTML file**

## **A. Raffle management dashboard**

Already implemented

The application supports multiple raffle projects within its workspace.

| Feature              | Existing functionality                                              |
| -------------------- | ------------------------------------------------------------------- |
| Create raffle        | Create a new raffle with its name, date, venue and theme            |
| Multiple raffles     | Manage several raffle configurations                                |
| Raffle dashboard     | View raffle name, date, status, participants, prizes and draws      |
| Raffle switching     | Switch between existing raffles                                     |
| Sample data          | Load a sample raffle to test functionality                          |
| Duplicate raffle     | Copy settings, prize lists, round plans and optionally participants |
| Archive              | Archive and restore raffles                                         |
| Reset                | Clear draw results while retaining participants and prizes          |
| Delete               | Permanently delete a raffle                                         |
| Lifecycle management | Draft, Live, Completed and Archived statuses                        |

One useful feature is duplication: the application allows a company to reuse a previous raffle configuration without copying its previous winners.

**Commercial application:** Companies could reuse their raffle configurations for annual staff parties, AGMs, conferences and customer appreciation events.

KAAO 59th AGM Raffle.html

## **B. Raffle and event configuration**

Already implemented

The Details section allows an administrator to configure:

| Feature       | Functionality                              |
| ------------- | ------------------------------------------ |
| Event name    | Custom raffle name                         |
| Date          | Event or raffle date                       |
| Venue         | Event location                             |
| Currency      | Configurable currency, default KES         |
| Ticket price  | Set a ticket price                         |
| Description   | Add event description                      |
| Branding      | Upload organisation or event logo          |
| Theme         | Classic, Custom, Aviation AGM or Christmas |
| Custom colour | Configure the primary theme colour         |
| Raffle status | Draft, Live, Completed or Archived         |

The file also contains configurable rules governing how winners are selected.

KAAO 59th AGM Raffle.html

## **C. Participant and ticket management**

Already implemented

The application has two participant-management approaches.

**1. Standard participant mode**

- Manually add participants.
- Assign individual ticket numbers.
- Import participants from Excel and CSV.
- Support columns such as Ticket No, Full Name and Notes.
- Search by participant name or ticket number.
- Remove individual participants.
- Detect duplicate ticket numbers.
- Preview imported records before committing.
- Add records to an existing list or replace the list.

**2. Tickets-only mode**

Useful for events where participants should remain anonymous on the display.

- Enter a starting and ending ticket number.
- Automatically generate ticket ranges.
- Import ticket numbers from spreadsheets.
- Support individual numbers and ranges, such as 101–110.
- Display winning ticket numbers without participant names.

**Additional import capabilities**

The spreadsheet reader can recognise variations in column headings and locate headings below introductory rows in a spreadsheet.

It also validates ticket numbers, duplicate entries and missing participant information.

An import template can be downloaded before uploading data.

KAAO 59th AGM Raffle.html

## **D. Prize and sponsor management**

Already implemented

Prize management is another fairly developed component.

| Feature          | Functionality                                   |
| ---------------- | ----------------------------------------------- |
| Add prizes       | Add prizes manually                             |
| Import prizes    | Excel and CSV import                            |
| Prize name       | Identify the item                               |
| Prize category   | Voucher, Hamper, Travel Ticket or Other         |
| Prize value      | Set estimated monetary value                    |
| Donor            | Record the company or person donating the prize |
| Quantity         | Add multiple identical prizes                   |
| Prize templates  | Download spreadsheet templates                  |
| Prize validation | Review errors before importing                  |
| Prize totals     | Calculate aggregate prize value                 |
| Prize removal    | Remove prizes from the list                     |

The application also allows prizes to be assigned to individual rounds.

KAAO 59th AGM Raffle.html

## **E. Automated raffle rounds**

Already implemented

This is a particularly useful feature for large corporate events.

The application supports:

- Creating multiple raffle rounds.
- Naming individual rounds.
- Assigning a specific number of prizes to each round.
- Uploading prizes directly into a specific round.
- Moving prizes between rounds.
- Automatically adjusting round counts.
- Planning rounds according to prize value.
- Allocating lower-value prizes to earlier rounds.
- Reserving the highest-value prize for the grand finale.
- Ending a round with its highest-value prize.

The default round configuration includes smaller prizes, mid-range prizes, major prizes and premium prizes/grand finale.

KAAO 59th AGM Raffle.html

## **F. Random winner selection and draw controls**

Already implemented

This is the core engine of the application.

The available controls include:

| Feature                  | Functionality                                                  |
| ------------------------ | -------------------------------------------------------------- |
| Random winner selection  | Select a ticket using browser cryptographic randomness         |
| Random prize order       | Randomise the order of prizes                                  |
| Repeat winners           | Allow or disallow repeat wins                                  |
| Maximum wins             | Set the maximum number of prizes per person                    |
| Winner exclusion         | Make previous winners sit out a configurable number of draws   |
| Grand finale eligibility | Restrict the grand prize to people who have not previously won |
| Draw animation           | Animate the ticket selection                                   |
| Winner hold              | Hold the winner before revealing them                          |
| Redraw                   | Void a previous winning entry and draw again                   |
| Round controls           | Move between rounds                                            |
| Draw progress            | Track prizes drawn and prizes remaining                        |

One important detail: the application saves the winning record before displaying the final result.

It also checks whether the browser supports secure random number generation before enabling draws.

KAAO 59th AGM Raffle.html

## **G. Live projector and audience display**

Already implemented

This is arguably one of the strongest features of the current application, especially for the KAAO AGM use case.

The application separates the administrative interface from the audience-facing projector display.

[Singapore's Best QR Code Registration and Digital Lucky Draw System - Searix](https://images.openai.com/static-rsc-4/B63e2h5IAHTZdVCSGlylhC96hv9ap4qbpWZjNxfx63gfGAG6wbLo4x3kimfkYgENBJYcgh7fctnYXb26j2wzAobypjOQOEhU3dK7jboHJDi6l1oTfmad5j7ivtqgPOZPpbieFeb95VQmb88heiNbUpaLbI8-LZ4myGFy0js2E5c?purpose=inline)

**Audience display**

Shows the draw, ticket number, winner and event branding.

[Top Quinceañera Videographers In Dallas | PartySlate](https://images.openai.com/static-rsc-4/c5XGtoRDOoWpTMLlealGKaK6wOSGTznJxXBYG6HfFGzPCnSiobTW-vbPjftcbFUatGPwhXItst60AksAML23WL1HB1SbDQVYCu0JuYnw96IRmiM_qqGN5yZOs_DtMJZ_439pfjUXJk44ym5JHD2_4pPXfKDPcV-Ae5usXkUugpQ?purpose=inline)

**Operator interface**

Controls the draw, reveals winners, manages rounds and monitors results.

Existing capabilities include:

- Separate projector window.
- Live updates from the operator interface.
- Projector connection heartbeat.
- Animated ticket selection.
- Winner reveal.
- Current prize information.
- Recent winners display.
- Progress through raffle rounds.
- Sponsor ribbon.
- Sponsor break screen.
- Finale screen.
- Full-screen mode.
- Keyboard and presentation clicker controls.

Projector keyboard controls include:

| Key         | Function       |
| ----------- | -------------- |
| Space       | Draw or reveal |
| Enter       | Draw or reveal |
| Arrow Right | Draw or reveal |
| F           | Full screen    |
| M           | Mute/unmute    |

The projector also supports a break screen that can display sponsors while the main draw is paused.

The audience display receives a separate display-safe data snapshot rather than the complete participant database.

KAAO 59th AGM Raffle.html

## **H. Branding and sponsor visibility**

Already implemented

The application already has several capabilities that would be commercially useful to other companies.

- Upload a custom event logo.
- Custom colours and themes.
- Custom projector headline.
- Custom finale message.
- Optional second finale message.
- Upload multiple sponsor logos.
- Remove individual or all sponsor logos.
- Display sponsor names from the prize donor information.
- Select which sponsors appear.
- Display a scrolling sponsor ribbon.
- Rotate sponsors on the break screen.
- Choose whether the audience sees prize values.
- Choose whether the audience sees the donor name.

An important distinction is that sponsor logos can be maintained separately from the prize list.

KAAO 59th AGM Raffle.html

## **I. Sound and visual effects**

Already implemented

There are six configurable audio slots:

| Audio slot       | Purpose                                  |
| ---------------- | ---------------------------------------- |
| Background music | Plays while the projector waits          |
| Drum roll        | Plays during the draw                    |
| Winner fanfare   | Plays after a winner is revealed         |
| Finale music     | Plays on the finale screen               |
| Get ready sound  | Plays before a round                     |
| Parachute drop   | Plays during the special prize animation |

Audio files can be uploaded in MP3, WAV and M4A formats, up to 8 MB per file.

Other effects include animations, celebrations, prize reveals and special Christmas-themed animations.

Audio uses IndexedDB for local persistence and can also use the optional cloud storage interface.

KAAO 59th AGM Raffle.html

## **J. Results, verification and reporting**

Already implemented

After a draw, the system maintains a record of winners.

The following winner statuses are available:

- Pending
- Verified
- Not present
- Claimed
- Void (for invalidated draws)

The results interface includes:

- Round information.
- Prize name and value.
- Ticket number.
- Winner name, where applicable.
- Verification status.
- Remaining undrawn prizes.
- Voided draw records.
- Redraw reason.

Export functionality includes:

- Excel results export.
- CSV results export.
- Draw log verification.
- Mark raffle as completed.
- Lock completed raffles against further editing.

The application also generates a SHA-256 hash chain for draw records and provides an integrity-checking function.

This is a useful foundation for accountability, although it is not yet equivalent to an independently maintained, immutable server-side audit log.



KAAO 59th AGM Raffle.html

KAAO 59th AGM Raffle.html



# **2. What is missing to make it a full-stack company platform?**

This is the most important part of the transformation.

The existing application is primarily concerned with operating the raffle. A commercial platform must also manage the organisations, their users, event data, access permissions, billing, integrations and security.

## **A. Multi-company registration and account management**

Not implemented in the HTML

At present, the application can manage multiple raffles, but this is not the same as supporting multiple independent companies.

I recommend introducing an organisational structure.

**RAFFLE PLATFORM**

Platform administration

**KAAO**

Organisation workspace

59th AGM

60th AGM

Members' events

**Company B**

Organisation workspace

Staff awards

Annual dinner

Customer promotions

**Company C**

Organisation workspace

Conference

Product launches

Customer engagement

**Company D**

Organisation workspace

Staff functions

Promotions

AGMs

Each company should have its own independent workspace.

**Features to add:**

1. Company registration.
2. Email verification.
3. User login and password recovery.
4. Company profile and registration details.
5. Company logo and brand configuration.
6. Multiple users per company.
7. Invitations for employees and event administrators.
8. Company-specific data storage.
9. Organisation-level reporting.
10. Account deactivation and deletion controls.

A KAAO administrator should never see another company's participants, prizes or raffle results unless access has explicitly been granted.

## **B. Role-based access control**

Not implemented

Different employees should have different responsibilities.

I recommend the following permissions structure:

| Role                  | Permissions                                                     |
| --------------------- | --------------------------------------------------------------- |
| Platform Super Admin  | Manage all organisations and platform operations                |
| Company Owner         | Manage organisation, staff, billing and all events              |
| Company Administrator | Create and manage events and raffles                            |
| Event Manager         | Configure participants, prizes, sponsors and rounds             |
| Draw Operator         | Execute draws and reveal winners                                |
| Auditor               | View draw records, verify results and download reports          |
| Prize Desk Officer    | Verify winners and manage prize collection                      |
| Display Operator      | Control projector display without accessing participant records |

This is particularly important for corporate AGMs, where the person organising the event should not necessarily have authority to alter draw rules or results.

You should also introduce an optional two-person approval process for redraws and exceptional changes.

## **C. Event and raffle registration**

Not implemented

The current application allows you to import participants, but companies should also be able to register their attendees directly.

New features:

- Public event registration page.
- Invitation-only registration.
- Participant registration forms.
- Bulk attendee uploads.
- Automatic participant ID generation.
- Unique ticket allocation.
- Multiple tickets per participant.
- QR code generation.
- Event check-in.
- Attendee attendance tracking.
- Registration closing dates.
- Participant eligibility rules.

For example, KAAO could register its AGM attendees before the event and automatically assign raffle tickets to eligible participants.

A participant could receive a confirmation message containing their unique raffle ticket number and QR code.

## **D. QR code scanning and event check-in**

Not implemented

[iPhone Rentals – Nationwide & Same-Day | MacEnthusiasts - MacEnthusiasts](https://images.openai.com/static-rsc-4/Yw71FIv9Q568vU124bOuFDldFpMzLfgWeMreQtAqPHA2tFzjdCbLdSTZZn6nbBnWxwnkBd6whwopsj2Ug0mg2BzX4lxZYnmcMlu0mtrHvr1z2iic_gKTTIkNpsNMP8W-Ch74KFu985OMo2fJqaAIkdeyQZz_ivtBiBNcGq2TnP8?purpose=inline)

[QR Code para Eventos: Crachás, Check-in e Credenciamento](https://images.openai.com/static-rsc-4/nGR8VFA3Ydr8nitsJ5dBz6w4jPg4BXL_X_NU6wrbddjsoEI85WftSH7R6jz3X5fJhZHnOdtbfq53TXkqxduPYZ0qSE5orUYtztG8d5OqoGKT2t5euCe5kZeJvVH3oZ3LZRPCONHdJd5i_V6a13fXpDod5gYiZqpync7mVBJgj_w?purpose=inline)

[6 Dynamic Event Ticket Example Designs for 2025 - OKZest](https://images.openai.com/static-rsc-4/iQseWNvGbo3b9hJ22X2pq-2oNKBSyiydxjMLQHfrKz3_KHw4nPtodWYJbO5FPE9rej0AAeljf8mkVAJp9vG9VhY7aXDRbxT-253ABZqoUvyex9vcrzpXULCVIeZnfQbP_dSjlxKxFTB2Hm173DpLY3PxdP7tDK4qJKVy_pRy7Xs?purpose=inline)

15

This would be a particularly useful addition.

An event staff member could scan an attendee's QR code and immediately retrieve:

- Participant name.
- Registration number.
- Ticket number.
- Attendance status.
- Raffle eligibility.
- Previous winnings, where permitted.

The system could then enforce a rule that only checked-in participants are eligible for a particular draw.

This should be optional, since some companies may want a raffle that includes remote participants or everyone on an imported list.

## **E. Prize claiming and handover management**

Not implemented

The current application has winner statuses but no complete prize handover workflow.

I recommend adding a dedicated Prize Management and Claims section.

Features:

- Winner notification.
- Prize collection status.
- Collection deadline.
- Person collecting the prize.
- Verification documents, where appropriate.
- Digital acknowledgement of receipt.
- Signature capture.
- Photo or attachment evidence.
- Prize handover history.
- Unclaimed prize reporting.

A company should be able to generate a final report showing which prizes were drawn, which winners were verified and which prizes were actually handed over.

## **F. Communication and notifications**

Not implemented

Integrate:

- Email notifications.
- SMS notifications.
- WhatsApp notifications.
- Winner announcements.
- Event registration confirmation.
- Ticket allocation confirmation.
- Prize collection instructions.
- Reminder notifications.

For Kenya, SMS and WhatsApp integration would be useful for AGM and conference organisers.

## **G. Online ticketing and payments**

Partially supported

The existing application has a ticket price field, but it does not have an integrated ticket sales or payment system.

Possible additions include:

- M-Pesa payments.
- Card payments.
- Online ticket purchases.
- Payment verification.
- Automatic ticket issuance after payment.
- Payment reconciliation.
- Refund tracking.
- Sales reports.

This could make the platform suitable for ticketed promotional campaigns and eligible paid raffles, subject to applicable gaming, lottery and promotional regulations.

## **H. Advanced reporting and analytics**

Partially supported

The existing application has winner reporting and export functionality. The commercial version should have a proper analytics dashboard.

Recommended KPIs:

| Category         | KPI                              |
| ---------------- | -------------------------------- |
| Events           | Total events created             |
| Participation    | Total registered participants    |
| Participation    | Total tickets issued             |
| Prizes           | Total prize inventory            |
| Prizes           | Total prize value                |
| Draw performance | Total draws completed            |
| Winners          | Winners verified                 |
| Prize claims     | Prizes collected                 |
| Sponsors         | Total sponsors and contributions |
| Operations       | Average time per draw            |
| Operations       | Pending and incomplete claims    |

The company should be able to filter results by event, date, raffle, sponsor and status.

# **3. Recommended platform modules**

I would organise the finished product into the following modules.

**01. Organisation Dashboard**

Company accounts, events, team members, statistics and recent activity.

**02. Event Management**

Create events, configure dates, venues, registration and event branding.

**03. Participants and Tickets**

Import participants, registrations, ticket assignment, QR codes and check-in.

**04. Prizes and Sponsors**

Manage donations, prizes, quantities, values, sponsors and prize inventory.

**05. Raffle Configuration**

Draw rules, eligibility, round planning, winner limits and draw configuration.

**06. Live Draw Studio**

Operator controls, live projector display, animations, sounds and presentation mode.

**07. Winners and Prize Claims**

Winner validation, redraw approvals, prize collection and acknowledgement.

**08. Reports and Audit**

Draw records, reports, analytics, verification and downloadable results.

**09. User and Team Management**

Permissions, invitations, staff accounts, activity history and access management.

**10. Subscription and Billing**

Plans, subscriptions, payments, invoices and usage limits.

# **4. Recommended technical architecture**

The existing interface should be retained as the starting point. I would not discard the raffle engine and rebuild the entire application unnecessarily.

Instead, separate it into three layers:

**FRONTEND — USER INTERFACE**

Company Dashboard · Event Admin · Live Draw · Projector · Public Registration

Existing HTML/CSS/JavaScript initially; modular frontend as it grows

REST API / WebSockets

**BACKEND — APPLICATION LOGIC**

Authentication · Permissions · Events · Raffles · Draw Engine · Notifications · Audit

Django REST Framework / Django Channels

**PostgreSQL**

Companies, events, participants, prizes, draws and users

**Object Storage**

Logos, audio, documents and exported reports

**Redis**

Real-time messaging, caching and background jobs

**Audit Storage**

Draw history, verification records and administrative actions

### **Suggested technology stack**

| Component               | Recommended technology                      |
| ----------------------- | ------------------------------------------- |
| Frontend                | Existing HTML, CSS and JavaScript initially |
| Frontend upgrade        | React + TypeScript when needed              |
| Backend                 | Python Django + Django REST Framework       |
| Database                | PostgreSQL                                  |
| Real-time communication | Django Channels + WebSockets                |
| Background jobs         | Celery                                      |
| Cache and messaging     | Redis                                       |
| File storage            | S3-compatible object storage                |
| Authentication          | Django authentication with secure sessions  |
| Deployment              | Docker + Nginx                              |
| Hosting                 | Cloud VPS or managed cloud infrastructure   |

Django REST Framework and PostgreSQL are particularly practical choices given your existing Python, Django and database experience.&#x20;

### **Why this architecture?**

The key advantage is that the application logic will no longer depend on the browser storing the raffle data.

The existing file uses localStorage as a fallback and supports a cloud database through a hosting-provided `window.claude` interface. That is useful for its current environment, but it is not a substitute for your own managed backend and organisation-specific data access controls.&#x20;

KAAO 59th AGM Raffle.html

KAAO 59th AGM Raffle.html



The new architecture would provide centralised records, independent company accounts, controlled access and reliable cross-device operation.

# **5. Recommended database structure**

The database should be designed around organisations rather than individual raffles.

| Database table        | Purpose                                            |
| --------------------- | -------------------------------------------------- |
| organizations         | Registered companies and associations              |
| users                 | Platform users                                     |
| memberships           | Users linked to organisations and their roles      |
| organization_settings | Company branding and preferences                   |
| events                | Conferences, AGMs, corporate events and promotions |
| event_staff           | Staff assigned to particular events                |
| raffles               | Individual raffle configurations                   |
| raffle_settings       | Rules and presentation configurations              |
| participants          | Registered or imported attendees                   |
| tickets               | Ticket assignments and eligibility                 |
| prizes                | Prize details, value and quantity                  |
| sponsors              | Sponsor information and assets                     |
| raffle_rounds         | Individual draw rounds                             |
| draws                 | Individual winner selections                       |
| draw_audit_logs       | Immutable draw and administrative history          |
| prize_claims          | Verification and prize handover records            |
| notifications         | Email, SMS and WhatsApp history                    |
| subscriptions         | Company plans and billing                          |
| media_assets          | Logos, audio and uploaded documents                |

**Important database principle:** Every organisation-owned record must be associated with an `organization_id`, either directly or through a properly controlled parent relationship.

This is essential for preventing one company's records from being accessed by another company.

I would also replace the current reliance on matching participants by full name with stable participant IDs. Two people can have the same name, and one person may hold several tickets.

# **6. Critical improvements to fairness, security and auditability**

The existing application already uses cryptographic randomness and a chained draw hash. Those are useful foundations, but a commercial raffle platform should take accountability considerably further.

I recommend:

**Server-side winner selection.** The backend should execute and record the actual winner selection. The browser should primarily handle the animation and presentation. This avoids making the operator's browser the authority for the winning result.

**Immutable draw records.** Preserve the original selection, eligible ticket pool, draw algorithm version, date, time, operator and result. Use append-only audit records with server-enforced restrictions.

**Independent verification.** Generate a verification reference for every draw, with a public verification page or QR code where appropriate.

**Controlled redraws.** Require a reason for a redraw and optionally a second authorised user to approve it. Retain the original result as void rather than deleting it.

**Eligibility snapshots.** Save the list or securely identifiable snapshot of eligible entries immediately before each draw.

**Privacy controls.** Encrypt sensitive information, restrict access and retain only necessary participant data. Preserve the existing separation between the administrative participant records and public projector display.

**Backup and recovery.** Automatically back up event and draw information and provide controlled recovery options.

These are particularly important when companies are relying on the platform for public promotions, shareholder events or high-value prizes.

# **7. Commercial features that can differentiate the platform**

Beyond reproducing the existing KAAO functionality, I would add features that make the platform useful throughout the year.

[Conference Registration Best Practices: Form Design, Ticket Types & Data | VenueSight](https://images.openai.com/static-rsc-4/INl55Dfdv3rOkwGAmbdoG9V-x6mHIfvU6YZV9Zq3pwSPtjxPxTL9mhtLJxOLO2-9Bvlu-vqHfufoLjp4KgPJarH73IDtFqg9JeiPw1HQ5JVq9hEEMyuGANbygq_qWStZmTHQ0hOcZX51sAwywwWlS0_6m3aFw9xf5pdDzgpuRCE?purpose=inline)

**Event microsite builder**

Allow each organisation to create a branded event page with registration, event information, schedules and raffle participation.

[Event Registration Application](https://images.openai.com/static-rsc-4/E9SVTEhuHsn6_rVkkmORIF9hQuULNdAGfBqc6kYjBpagebrbf7ntYLurcn09EtnLhfmfU3arJyM_XMLJS-5ck6DXmQLjfb3CzNsThsUk8B_5emZxUIrNJuLy8U4ovsxLlPC_VBF7CvvDiWRFI5g7dQeFMtKY7L1hZoF5QfOjFtE?purpose=inline)

**Digital tickets and QR codes**

Generate individual tickets, manage attendee entry and connect registration records to draw eligibility.

[TechX: Leading Business Transformation with Data & GenAI](https://images.openai.com/static-rsc-4/xnFfMewUJYymOhkPVriOYrC-inqNbsgxS3qpFmu6GuOXvkL_ANPkfFg-3iXP3lMBcAfKbltwQ8_LMq6HZqk7ZAiAHPCNykH278Y8Ln-OyheeuGopED-6z28fJ_yONVtm26zWgKBqa7XxrBUt5xLX_tDt28Wj1UGfbWWVuj3Z6s0?purpose=inline)

**Sponsor activation platform**

Manage sponsorship tiers, sponsor profiles, logo placements, display rotations and sponsor visibility reports.

[SEICO YEAR END PARTY 2025 – NƠI HỘI TỤ CỦA NHỮNG TINH THẦN THÉP](https://images.openai.com/static-rsc-4/Mpq2J-BxExbmO8IK0QdbxnzRZDR33wdtmdSWu6UjPZZLg6Ln1LlC8vp_eMIb0ZJDkfoGx6g1qwf4TGOnPli6_fdAFSVLSUxCIaWixH_OIe_31eCSNm_tsWLXGzG4FfM1OmrQQJhJOzJkMM5IDa6IChEJTshDcRoOLYhwCtfml0g?purpose=inline)

**Multiple draw formats**

Support lucky draws, employee awards, customer giveaways, conference engagement and category-specific draws.

[Introducing Goldcast's New ROI Dashboard for Event Performance Metrics](https://images.openai.com/static-rsc-4/yNBaOngAXdehLqVDiVvOMQaCPODvhfNZ5dBQVuIAWnvpk5SEIHsEt8HynDA9_210DCM_m-A-En2OMtDlZBVHItPPpETN98cmm7uAb_q6RaTAnu5KEXpFuYP3C0i39ic6cS-L-OpVPgH9otFEGq4vDt6tp05O8heEJtF_TSPdEGM?purpose=inline)

**Cross-event analytics**

Let organisations compare participation, event engagement, prize distribution, sponsorship and draw performance across multiple events.

[Partner with SandeshAI | WhatsApp API Affiliate and White Label Program](https://images.openai.com/static-rsc-4/D4B3FIq7-2yKdfdQrSMB1b8DJVGoONB7kPpvf-HyVeFseNLVzVH8wlkoKeXU3fVDuphQ1S9DPOaDjU9Rhh2LYerD7CZdD-LOBSxuwq-UdOzpAkxviPSdJNfTpYzXPRNmm0nP5nsaKWa09zDi2jcHNQEb3nEvNFgGd3FqSkKopnA?purpose=inline)

**White-label platform**

Companies can use their own logos, colours, custom domains and branding instead of the platform's default identity.

# **8. Recommended development priorities**

I would not attempt to implement all the features simultaneously. The existing raffle engine should be productised first.

Priority 1 — Essential

**Build the multi-company foundation.**

| Feature                 | Objective                                          |
| ----------------------- | -------------------------------------------------- |
| User accounts           | Registration, login and password recovery          |
| Organisation management | Separate company workspaces                        |
| Permissions             | Role-based access                                  |
| PostgreSQL              | Central database                                   |
| REST API                | Connect the existing HTML interface to the backend |
| Cloud storage           | Centralised event and raffle persistence           |
| Real-time sync          | Operate projector and dashboard across devices     |
| Server-side audit       | Protect winner records and draw history            |

This stage converts the application into a genuine full-stack product.

Priority 2 — Event operations

**Make it a complete event raffle solution.**

- Public registration pages.
- QR codes and event check-in.
- Automated ticket assignment.
- Prize claiming and collection.
- Email, SMS and WhatsApp notifications.
- Enhanced sponsor management.
- Advanced reporting.
- Multiple simultaneous event operators.

Priority 3 — Commercialisation

**Make it a revenue-generating SaaS platform.**

- Subscription plans.
- Company billing.
- M-Pesa integration where appropriate.
- Event-based or annual pricing.
- Usage limits and subscription entitlements.
- White-label branding.
- Custom domains.
- Platform administration.
- Customer support management.

# **9. How I would implement the KAAO AGM workflow on the finished platform**

The finished system should support this workflow without requiring the KAAO team to manipulate spreadsheets manually throughout the event.

1. **KAAO registers its organisation**

   The association creates its company workspace and invites authorised staff.
2. **Create the 59th AGM event**

   Configure the venue, date, logo, colour scheme, event information and staff.
3. **Register AGM participants**

   Import the membership/attendee list or register participants. Generate and assign tickets.
4. **Set up sponsors and prizes**

   Add sponsors, upload logos, record donated prizes and assign their values.
5. **Configure the raffle**

   Define rounds, eligibility, winner limits, grand finale conditions and draw sequence.
6. **Run the live draw**

   The operator executes the draw while the projector receives real-time updates.
7. **Verify and hand over prizes**

   The prize desk verifies winners, records collection and obtains acknowledgement.
8. **Close the event**

   Generate the final results, sponsor report, draw audit and prize collection report.

# **10. My final recommendation**

I would position this as a **Multi-Tenant Event Engagement and Raffle Management Platform**, rather than limiting it to a raffle application.

The existing KAAO raffle functionality becomes the first major module of a broader event platform.

The product could serve:

| Market                   | Potential use                                       |
| ------------------------ | --------------------------------------------------- |
| Associations             | AGMs, member engagement and annual dinners          |
| Corporates               | Staff awards, annual parties and customer giveaways |
| Conference organisers    | Delegate engagement and conference prizes           |
| Hotels and hospitality   | Guest promotions and customer rewards               |
| NGOs                     | Fundraising events and donor engagement             |
| Educational institutions | Graduation events and student promotions            |
| Exhibition organisers    | Visitor engagement and exhibitor-sponsored draws    |
| Marketing agencies       | Promotional campaigns for clients                   |

**The most important first step is to preserve the existing working raffle interface and build the missing multi-company backend around it.**

I would prioritise three things before introducing additional animations or presentation features:

1. Organisation accounts with secure data isolation.
2. PostgreSQL-backed event, participant, prize and draw management.
3. Server-controlled draw execution, real-time projector synchronisation and auditable results.

Once those are in place, the existing KAAO AGM raffle becomes a reusable commercial product rather than an application tied to one event.