# Multi-Tenant Event & Raffle Management Platform

## Product Requirements Document (PRD), Technical Requirements Document (TRD), Full-Stack Engineering Roadmap and Deployment Guide

**Document status:** Initial product and engineering baseline  
**Version:** 1.0  
**Prepared:** 5 December 2026  
**Source application:** `KAAO 59th AGM Raffle.html`  
**Working product description:** A multi-company platform for managing events, participants, tickets, prizes, sponsors, live draws, winner verification and prize handover.  
**Proposed stack:** React + TypeScript, Django + Django REST Framework, PostgreSQL, Redis, Django Channels, Celery and S3-compatible object storage.

> **Document purpose:** This is the single implementation roadmap for taking the existing KAAO AGM raffle application from a standalone HTML/JavaScript application to a secure, deployable, multi-tenant full-stack SaaS platform. It combines the PRD, TRD, architecture, data model, API plan, engineering backlog, local setup, testing, deployment and operational handover.

---

# 1. Executive Summary

## 1.1 Product vision

Build a reusable, multi-tenant event engagement and raffle management platform that allows associations, corporates, conference organisers, hotels, educational institutions, NGOs and event agencies to create events, register or import participants, issue tickets, manage prizes and sponsors, run controlled live draws, verify winners and account for prize handovers.

The KAAO 59th AGM raffle application is the functional starting point. Its existing raffle workflow should be preserved and refactored rather than discarded. The first release should move authority for accounts, tenant data, draw records and audit history from the browser into a managed backend.

## 1.2 Product positioning

The product should not be limited to a random-number generator. It should be positioned as an **Event and Raffle Operations Platform** with a live draw studio as one of its core modules.

The product should support:

- Multiple independent organisations on one platform.
- Multiple events per organisation.
- Multiple raffles per event.
- Participants and ticket records imported from spreadsheets or registered online.
- Prize inventory and sponsor management.
- Configurable eligibility and draw rules.
- Real-time operator and projector experiences.
- Winner verification and prize handover.
- Reports, audit trails and organisation-level analytics.
- Optional subscription, usage limits and white-label capabilities.

## 1.3 Product principles

1. **Tenant isolation first:** no organisation can read or alter another organisation's data.
2. **Server-authoritative draws:** the backend, not the browser, determines and records the winning entry.
3. **Preserve the working raffle workflow:** port proven functionality with tests before changing its business rules.
4. **Operator usability:** the draw operator should be able to run an event without navigating complex administration screens.
5. **Audience privacy:** the projector receives only the information approved for public display.
6. **Auditable actions:** draws, voids, redraws, rule changes, approvals and prize claims must be traceable.
7. **Progressive delivery:** launch a reliable raffle platform before expanding into ticket commerce, marketing automation or a full event management suite.

## 1.4 Success measures

The initial release is successful when an organisation can independently:

- Register and create its workspace.
- Invite users and assign roles.
- Create an event and raffle.
- Import participants and prizes using supported templates.
- Preview and validate imports before saving.
- Configure draw rules and rounds.
- Connect an operator screen to a separate projector screen.
- Conduct draws using server-side secure randomness.
- Verify and record winners.
- Void and redraw a result with a reason and audit record.
- Export results and an audit report.
- Complete the event without losing its records.

Operational success should also be measured through API availability, draw processing reliability, real-time display latency, successful backup restoration and security test results.

---

# 2. Existing Application Assessment

## 2.1 What already exists in `KAAO 59th AGM Raffle.html`

The source is a single-page HTML application with embedded CSS and JavaScript. It includes an operational raffle model, management screens, import/export routines, a draw workflow and a separate projector mode.

### Existing features to preserve

| Area | Existing capability | Migration treatment |
|---|---|---|
| Raffle workspace | Create, switch, sample, duplicate, archive, restore and delete raffles | Preserve the user workflow; move records to tenant-scoped API resources |
| Raffle details | Name, date, venue, currency, ticket price, description, theme, colour and logo | Preserve and extend with organisation/event relationship |
| Participants | Manual ticket range entry, participant list, participant search and deletion | Preserve; introduce stable participant and ticket IDs |
| Tickets-only mode | Ticket-number-only entries without names in the public winner display | Preserve as a privacy mode |
| Spreadsheet imports | CSV/XLS/XLSX import, templates, header recognition, validation preview, append and replace | Preserve the import experience; move parsing/validation to tested backend services where appropriate |
| Prizes | Manual entry, name, type, value, donor, quantity, imports, templates and totals | Preserve and make prize inventory records persistent in PostgreSQL |
| Rounds | Add/remove rounds, allocate prizes, adjust counts and plan rounds by value | Preserve the rule set and cover it with unit tests |
| Draw rules | Repeat-win control, maximum wins, sit-out gap, grand-finale eligibility, random prize order and round closer | Preserve as explicit versioned raffle rules |
| Draw execution | Cryptographic browser randomness, ticket selection, animation and saved winner record | Move selection and result creation to server-side draw service; keep animation client-side |
| Redraws | Void an earlier draw with a reason and re-run the prize | Preserve; add server transaction, approval policy and append-only history |
| Projector | Separate display mode, live state, winner reveal, rounds, recent winners, break and finale screens | Preserve; replace local/host-specific message bus with authenticated WebSocket channels |
| Sponsors | Sponsor names from prize donor data, selected sponsor display, sponsor logo uploads and rotating break display | Preserve and introduce dedicated sponsor records and media assets |
| Audio and effects | Background music, drum roll, winner fanfare, finale, ready and drop audio; visual effects | Preserve as configurable presentation assets; store files in object storage |
| Results | Winner statuses, remaining prizes, void history, Excel/CSV export and completion state | Preserve and add filters, PDF reports and controlled audit exports |
| Draw integrity | SHA-256 chained draw records with a browser-side verification routine | Retain as a starting concept; redesign as server-side append-only audit evidence |
| Activation | Client-side signed activation/licence validation and watermark | Replace or integrate with account entitlements and subscription plans; do not use it as user authentication |
| Storage | localStorage fallback, IndexedDB audio and optional host-provided cloud database interface | Replace as authoritative storage with PostgreSQL and object storage; keep local caching only for user experience |

## 2.2 Important implementation observations

The following observations matter when planning the migration:

- Raffle state is represented in browser-side JavaScript objects. The `newRaffle` model includes details, settings, rounds, prizes and draws.
- Participants are stored separately from the raffle model in the client state.
- The application persists either through browser storage or an optional host-provided database interface accessed through `window.claude.use('db')`.
- The projector uses a separate `#display` mode and receives a display-safe snapshot through a small browser/database communication abstraction.
- The draw candidate pool is calculated in the browser by `poolFor`, and the selection is performed in `doDraw` using browser cryptographic randomness.
- The existing draw hash chain is created in `sealDraw` and checked by `auditCheck`. The current implementation is a useful integrity check, but browser-controlled data and storage do not provide server-enforced immutability or independent proof of a fair draw.
- Spreadsheet exports are produced in the browser. The application includes CSV and XLSX generation paths.
- Audio files can be stored in IndexedDB and, where the optional cloud service exists, in cloud documents.
- The activation flow validates a signed licence key in the client. This is not a multi-user authentication system, tenant access control system or subscription billing service.
- The application is delivered as one large HTML file, so business logic, rendering, storage, imports, licensing, display communication and presentation are tightly coupled.

## 2.3 Existing limitations to address

| Limitation | Product/technical consequence | Required change |
|---|---|---|
| No organisation registration and tenant boundary | Multiple companies cannot safely operate isolated workspaces | Add organisation, membership and tenant-scoped permissions |
| No formal user identity lifecycle | No managed account, invite, password reset or session lifecycle | Add authentication and account management |
| Client is authoritative for draw selection | Operator browser has excessive authority over a high-trust action | Move candidate calculation and selection to the backend |
| Browser/local persistence fallback | Data can be device-specific, cleared or subject to browser quota | PostgreSQL as source of truth; object storage for media |
| Host-specific optional database integration | Deployment is coupled to a particular viewer/runtime | Use owned API, database and WebSocket services |
| No tenant-aware RBAC | Users cannot be given scoped operational roles | Add organisation and event roles with server-side enforcement |
| Hash chain held with mutable application data | Integrity checks are not independently protected | Append-only server audit, signed export/verification and backup controls |
| Participant identity inferred by full name in parts of winner logic | People with the same name may be treated as one person; name changes may split identity | Use stable participant IDs and explicit household/team grouping only when configured |
| Projector communication shares a browser/database bus | Not suitable for multi-tenant access control or managed cross-device presence | Authenticated WebSockets, one-time display pairing tokens and scoped channels |
| Prize status is limited to winner status | Does not fully record claim and physical handover | Add prize claim and handover workflow |
| Client-side activation licensing | Does not provide central account billing or subscription entitlements | Add plans, subscriptions and feature entitlements in the backend |

## 2.4 Migration rule

Do not assume every current behaviour is correct simply because it exists. Before porting a rule, capture its current behaviour in a test and confirm the intended business rule with the product owner. This is particularly important for repeat winners, sit-out gaps, ticket grouping, random prize order, grand-finale eligibility, round ordering and redraw treatment.

---

# 3. Product Requirements Document (PRD)

## 3.1 Problem statement

Event organisers frequently assemble participant lists, raffle tickets, prizes, sponsor logos and draw records across spreadsheets, presentation software and disconnected tools. During a live AGM or conference, organisers need a controlled process that can run a draw, update a projector in real time, record the outcome and account for prize handover.

The existing KAAO raffle demonstrates a working event draw workflow. The new product must make that workflow reusable across independent organisations and accessible across devices with appropriate access controls.

## 3.2 Goals

### Product goals

- Convert the single-organisation raffle application into a multi-tenant platform.
- Preserve the existing core raffle experience.
- Support event and raffle lifecycle management.
- Securely manage participants, tickets, prizes, sponsors and media.
- Execute draws using a server-authoritative process.
- Synchronise an operator interface and projector display in real time.
- Provide complete winner, claim and audit records.
- Provide a foundation for SaaS subscription and white-label monetisation.

### User goals

- Set up an event without developer assistance.
- Reuse previous event configurations.
- Import existing Excel/CSV data with clear validation feedback.
- Delegate tasks to staff without sharing the company owner account.
- Operate a live draw with minimal clicks.
- Prevent unauthorised edits after the draw starts or closes.
- Verify winners and reconcile prizes after the event.

## 3.3 Non-goals for the first release

The following are intentionally excluded from the first production release unless prioritised separately:

- Full event ticket marketplace.
- Hotel booking or travel management.
- Full conference agenda and speaker management.
- General-purpose CRM and marketing automation.
- Public social network features.
- Native iOS and Android applications.
- Complex financial accounting.
- Paid lottery or gambling operation without jurisdiction-specific legal review and licensing.
- Machine-learning-based winner selection or predictive scoring.

## 3.4 Target customers and use cases

| Customer segment | Example use case | Key requirements |
|---|---|---|
| Associations | AGM, annual dinner, membership event | Member imports, ticket eligibility, sponsor management, audit report |
| Corporates | Staff party, employee awards, customer engagement | Role permissions, branded projector, repeatable templates, prize claims |
| Conference organisers | Delegate engagement and sponsor giveaways | Attendee check-in, QR tickets, sponsor visibility, live display |
| Hotels and hospitality | Guest promotions and loyalty events | Guest privacy, controlled eligibility, branded presentation |
| Educational institutions | Graduation, alumni or student events | Bulk participants, ticket ranges, audience-friendly display |
| NGOs and foundations | Donor or beneficiary events | Eligibility controls, auditability, data minimisation |
| Event agencies | Manage raffles on behalf of clients | Multiple client workspaces, delegated access, white-label options |

## 3.5 User personas

### Platform Super Administrator

Manages platform-level operations, organisation onboarding, subscription products, support access, security settings and platform health. Platform support access to customer data must be restricted, logged and justified.

### Company Owner

Owns the organisation workspace, invites staff, assigns roles, manages organisation branding and subscriptions, and has visibility across the organisation's events.

### Company Administrator

Creates events and raffles, manages settings, participants, prizes and team assignments.

### Event Manager

Coordinates one event and its raffles, participants, sponsors and operational readiness.

### Draw Operator

Runs the live draw, controls reveal and break states, and cannot silently edit participant or prize data after the draw has started.

### Auditor

Reviews draw history, rule snapshots, audit records, voids, approvals and exports. Read-only by default.

### Prize Desk Officer

Searches winners, verifies identity according to the organisation's policy, records claims and marks prizes as handed over.

### Display Operator

Connects and monitors the projector. Receives only display-approved data and cannot access the participant database or administrative controls.

### Participant

Registers or is imported, receives ticket information, may receive winner notifications and can review permitted event/claim instructions.

## 3.6 Product modules and requirements

Priority definitions:

- **P0:** Must be complete before the first production pilot.
- **P1:** Important for a complete operational release; may follow the pilot.
- **P2:** Commercial expansion or advanced capability.

### Module A — Authentication and organisation management

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| ORG-001 | Register an organisation | P0 | A user can create an organisation with name, type, country, contact email and time zone |
| ORG-002 | Verify account email | P0 | Unverified accounts cannot access restricted organisation functions |
| ORG-003 | Log in and log out | P0 | Authenticated sessions are created and revoked securely |
| ORG-004 | Password reset | P0 | A time-limited reset process is available and single-use |
| ORG-005 | Organisation profile | P0 | Owner can update company profile, logo, default currency and branding |
| ORG-006 | Invite organisation users | P0 | Owner/admin can invite users by email and assign a role |
| ORG-007 | Organisation membership | P0 | User may belong to more than one organisation and must explicitly select the active workspace |
| ORG-008 | Tenant isolation | P0 | API and database queries reject access to records belonging to another organisation |
| ORG-009 | Deactivate a member | P0 | Deactivated members lose access immediately and historical actions remain attributable |
| ORG-010 | Platform administration | P1 | Super admin can manage organisation status and platform-level support actions |

### Module B — Event management

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| EVT-001 | Create event | P0 | Create an event with name, description, start/end dates, venue, time zone and status |
| EVT-002 | Edit event | P0 | Event details can be changed according to event status and user permission |
| EVT-003 | Archive event | P1 | Archived events remain available for reporting but cannot be operated |
| EVT-004 | Event branding | P0 | Event can override organisation logo, colours and display copy |
| EVT-005 | Assign event staff | P0 | Event owner/admin can assign users to event roles |
| EVT-006 | Event overview | P1 | Event page summarises raffles, participants, prizes, draw status and claims |
| EVT-007 | Duplicate event | P1 | A previous event's configuration can be copied without copying draws or personal information by default |

### Module C — Raffle setup and rules

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| RAF-001 | Create raffle | P0 | Raffle belongs to an event and receives a unique ID |
| RAF-002 | Configure raffle details | P0 | Name, description, currency, status, theme, logo and display messages are configurable |
| RAF-003 | Configure draw rules | P0 | Repeat-win, max-win, sit-out gap, grand-finale and prize-order rules are persisted as a versioned settings snapshot |
| RAF-004 | Lock configuration after first draw | P0 | Material rule changes are blocked after the first draw unless an authorised reset/restart workflow is used |
| RAF-005 | Duplicate raffle | P1 | Configuration and optionally prizes/rounds can be copied without copying winners |
| RAF-006 | Complete or cancel raffle | P0 | Only authorised roles can transition raffle status, with reason and audit record where required |
| RAF-007 | Tickets-only privacy mode | P0 | Public display can show ticket numbers without participant names |

### Module D — Participant and ticket management

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| PAR-001 | Create participant | P0 | Participant has stable ID and belongs to an organisation/event context |
| PAR-002 | Add/import participants | P0 | CSV/XLSX imports support documented templates and preview before commit |
| PAR-003 | Import validation | P0 | Invalid and duplicate rows are identified with row number and explanation |
| PAR-004 | Add ticket numbers | P0 | A ticket has a unique number/code within the relevant raffle |
| PAR-005 | Tickets-only mode | P0 | Ticket entries can exist without participant identity |
| PAR-006 | Manual ticket ranges | P0 | Operator can add and validate ranges without creating duplicate tickets |
| PAR-007 | Participant eligibility | P0 | Entries can be active, ineligible, withdrawn or disqualified with reason and history |
| PAR-008 | Search and filter | P0 | Staff can search by participant ID, name, ticket or status within their scope |
| PAR-009 | Import append/replace | P0 | User explicitly selects append or replace; destructive replacement requires confirmation and is prohibited after draw starts unless controlled reset is approved |
| PAR-010 | Registration page | P1 | Organisation can publish a registration form for an event |
| PAR-011 | QR tickets | P1 | Ticket/participant can have a unique, non-guessable QR token |
| PAR-012 | Check-in | P1 | Staff can scan/search and record attendance with timestamp and operator |

### Module E — Prize and sponsor management

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| PRZ-001 | Create prize | P0 | Prize contains name, category/type, value, currency, donor, quantity and status |
| PRZ-002 | Import prizes | P0 | CSV/XLSX import supports preview, validation, append and replacement rules |
| PRZ-003 | Prize quantity | P0 | A quantity greater than one is represented as separate prize instances or equivalent controlled inventory units |
| PRZ-004 | Assign prize to round | P0 | A prize is assigned to at most one active round within a raffle |
| PRZ-005 | Sponsor records | P0 | Sponsor is a distinct entity linked to event/prize contributions |
| PRZ-006 | Sponsor logos | P0 | Logo/image files are uploaded to object storage and displayed in configured order |
| PRZ-007 | Sponsor selection | P1 | Admin can choose sponsor display rotation and placement |
| PRZ-008 | Prize inventory value | P1 | System calculates total prize value and sponsor contribution summaries |
| PRZ-009 | Prize status | P0 | Prize moves through available, drawn, claimed, handed-over, cancelled or other approved lifecycle states |

### Module F — Rounds and draw studio

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| DRW-001 | Create rounds | P0 | Operator/admin can create, name, order and configure rounds |
| DRW-002 | Plan rounds by value | P0 | Existing lower-value-to-higher-value planning behaviour is reproducible and covered by tests |
| DRW-003 | Server-side candidate calculation | P0 | Backend computes the eligible pool based on saved rule snapshot and current state |
| DRW-004 | Server-side winner selection | P0 | Backend uses a cryptographically secure random source and records draw evidence transactionally |
| DRW-005 | Prevent duplicate prize draw | P0 | A prize instance cannot be awarded twice unless prior award is voided through the controlled process |
| DRW-006 | Hold and reveal | P0 | Result may be withheld from projector until authorised reveal action |
| DRW-007 | Break screen | P0 | Operator can pause audience display while retaining draw state |
| DRW-008 | Redraw/void | P0 | Original draw is preserved as void, reason is mandatory, replacement draw references original |
| DRW-009 | Concurrent operator protection | P0 | Two simultaneous draw requests cannot create duplicate draws for the same raffle/prize state |
| DRW-010 | Projector connection status | P0 | Operator sees connected/disconnected status and last heartbeat |
| DRW-011 | Random prize order | P0 | Existing random prize selection mode is preserved where enabled |
| DRW-012 | Eligibility rules | P0 | Repeat-win, maximum wins, sit-out gap and grand-finale rules are applied by backend tests |
| DRW-013 | Sound/effects | P1 | Configurable sounds and presentation effects work without affecting draw result integrity |
| DRW-014 | Multiple operator devices | P1 | Authorised operators can connect while server enforces one active draw operation at a time |

### Module G — Winner verification and prize claims

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| WIN-001 | Winner status | P0 | Pending, verified, not present and claimed states are supported where appropriate |
| WIN-002 | Winner search | P0 | Prize desk can locate a winner by ticket, participant or draw reference |
| WIN-003 | Record verification | P0 | Verification action captures operator and timestamp |
| WIN-004 | Prize claim | P1 | A claim record is linked to a draw and prize |
| WIN-005 | Handover acknowledgement | P1 | Officer records handover date, recipient and acknowledgement evidence where required |
| WIN-006 | Unclaimed report | P1 | Admin can report prizes not collected by the configured deadline |
| WIN-007 | Data minimisation | P0 | Verification evidence is collected only if needed and access is restricted |

### Module H — Projector and audience display

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| DSP-001 | Separate display route | P0 | Projector runs in a display-only view isolated from administrative routes |
| DSP-002 | Pair display device | P0 | Operator creates a short-lived, one-time or revocable display pairing token |
| DSP-003 | Real-time updates | P0 | Draw state updates through WebSocket channel scoped to the raffle |
| DSP-004 | Display-safe payload | P0 | No phone numbers, email addresses, private notes, complete participant list or internal audit details are sent |
| DSP-005 | Branding | P0 | Event logo, colours, headline, sponsors and finale messages are configurable |
| DSP-006 | Recent winners | P0 | Recent winners may be shown according to event settings |
| DSP-007 | Full-screen and keyboard controls | P0 | Full-screen and approved presentation controls work on supported browsers |
| DSP-008 | Reconnect behaviour | P0 | Display automatically resynchronises with the current server state after network interruption |
| DSP-009 | Manual privacy override | P0 | Operator can hide names and switch to tickets-only display mode |

### Module I — Reporting and audit

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| AUD-001 | Draw audit event | P0 | Every draw, void, reveal, completion and material rule change produces an audit record |
| AUD-002 | Rule snapshot | P0 | Each draw references the exact rule version used to calculate eligibility |
| AUD-003 | Candidate-set evidence | P0 | Draw stores count and cryptographic digest of eligible candidates, with a protected snapshot or reconstruction method according to retention policy |
| AUD-004 | Hash-linked audit | P0 | Server creates a tamper-evident chain or equivalent signed evidence |
| AUD-005 | Audit verification | P0 | Authorised auditor can run verification and see any mismatch or missing evidence |
| AUD-006 | Excel/CSV exports | P0 | Results export includes appropriate columns and respects privacy mode/permissions |
| AUD-007 | PDF report | P1 | Event summary, draw results, prize summary and audit reference can be exported to PDF |
| AUD-008 | Dashboard analytics | P1 | Event, participant, prize, sponsor and claim KPIs are available |

### Module J — Notifications and commercial features

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| NTF-001 | Email notifications | P1 | Registration, invitations and winner messages use configurable templates |
| NTF-002 | SMS integration | P1 | Provider abstraction supports SMS delivery, status and retry tracking |
| NTF-003 | WhatsApp integration | P2 | Business messaging integration is optional and uses approved templates/provider rules |
| COM-001 | Subscription plans | P2 | Platform can define plan, price, usage limits and feature entitlements |
| COM-002 | Billing | P2 | Organisation can view plan, invoice and payment history |
| COM-003 | White-label | P2 | Eligible plan can customise platform identity and custom domain |
| COM-004 | Payment gateway | P2 | Payment provider integration is implemented only after compliance and business model approval |

## 3.7 Primary user journeys

### Journey 1 — Organisation onboarding

1. User visits platform landing page.
2. User creates account and verifies email.
3. User creates organisation workspace.
4. User enters organisation profile and default settings.
5. User invites colleagues and assigns roles.
6. User lands on organisation dashboard.

### Journey 2 — Create and configure event raffle

1. Company administrator creates event.
2. Administrator creates raffle under the event.
3. Administrator configures branding and draw rules.
4. Event manager imports participants and tickets.
5. Event manager imports prizes and sponsors.
6. System displays import validation summaries.
7. Administrator assigns prizes to rounds.
8. Event manager runs readiness checks.
9. Administrator locks the raffle configuration for live operation.

### Journey 3 — Live draw

1. Operator opens the draw studio.
2. Operator pairs a projector display using a one-time token.
3. Projector subscribes to a display-safe raffle channel.
4. Operator starts a draw.
5. Backend validates status, rules, eligibility, prize availability and concurrency lock.
6. Backend selects and stores the winner and audit evidence in one transaction.
7. Operator view receives the committed result.
8. Operator reveals the result to the projector when appropriate.
9. Projector animates the result and displays approved winner/prize information.
10. Draw state and audit log remain available after the event.

### Journey 4 — Redraw

1. Authorised operator selects a previous draw.
2. Operator enters a mandatory reason.
3. If configured, a second authorised user approves.
4. Backend appends a void event; original draw is not deleted.
5. Prize becomes eligible for a replacement draw according to the raffle rules.
6. Replacement draw references the voided draw.
7. Both records remain visible in history and exports.

### Journey 5 — Prize handover

1. Prize desk searches the draw or scans ticket QR code.
2. System displays the allowed winner and prize information.
3. Officer verifies winner according to event policy.
4. Officer records verified/claimed/handover status.
5. System timestamps and attributes the action.
6. Event report lists collected, unclaimed and pending prizes.

## 3.8 Product readiness checklist

The first production pilot cannot proceed until all P0 acceptance criteria pass, including tenant isolation, server-side draw authority, projector privacy, transaction safety, audit integrity, import validation, backups and recovery testing.

---

# 4. Technical Requirements Document (TRD)

## 4.1 Proposed system architecture

### High-level architecture

```mermaid
flowchart TB
    subgraph Clients[Client applications]
      WEB[Company web dashboard]
      OP[Live draw operator]
      DISP[Projector display]
      PUB[Public event registration]
    end
    subgraph Edge[Edge and delivery]
      CDN[CDN / Static asset delivery]
      NGINX[Nginx / HTTPS reverse proxy]
    end
    subgraph App[Application services]
      API[Django REST API]
      WS[Django Channels WebSockets]
      JOB[Celery workers]
      BEAT[Celery scheduler]
    end
    subgraph Data[Managed data services]
      PG[(PostgreSQL)]
      REDIS[(Redis)]
      OBJ[(S3-compatible object storage)]
    end
    MAIL[Email / SMS / WhatsApp providers]
    MON[Logs, metrics, error monitoring]
    WEB --> CDN
    OP --> NGINX
    DISP --> NGINX
    PUB --> NGINX
    CDN --> NGINX
    NGINX --> API
    NGINX --> WS
    API --> PG
    API --> REDIS
    API --> OBJ
    WS --> REDIS
    JOB --> PG
    JOB --> OBJ
    JOB --> MAIL
    BEAT --> REDIS
    API --> MON
    WS --> MON
    JOB --> MON
```

### Responsibility boundaries

- **React frontend:** presentation, forms, client-side validation, import preview, operator experience and projector rendering. It must not be the authority for tenant access or winner selection.
- **Django REST API:** authentication, permissions, business rules, organisation scoping, event and raffle operations, reporting endpoints and administration.
- **Draw service:** validates the current raffle state, calculates eligible tickets, performs secure random selection and writes results and audit evidence transactionally.
- **Django Channels:** broadcasts display-safe state updates and operator presence/connection information.
- **Celery:** sends notifications, generates reports, handles import jobs and other slow or retryable tasks.
- **PostgreSQL:** source of truth for structured records and event history.
- **Redis:** channel layer, cache and task broker. It is not the durable source of raffle records.
- **Object storage:** logos, sponsor media, audio files, import files and generated reports.

## 4.2 Technology decisions

| Layer | Technology | Reason / usage |
|---|---|---|
| Frontend | React + TypeScript + Vite | Component-based dashboard and maintainable operator/display applications |
| UI styling | CSS modules or a consistent utility/component system | Reusable branding, responsive layouts and design tokens |
| Backend | Python + Django | Authentication, administration, ORM, permissions and application services |
| API | Django REST Framework | Versioned REST endpoints and serializer validation |
| API schema | drf-spectacular / OpenAPI | Documented API contract and generated client support |
| Primary database | PostgreSQL | Relational integrity, transactional draw operations and tenant-scoped records |
| Real-time | Django Channels | Projector updates and operator presence |
| Channel layer | Redis | Cross-process WebSocket message distribution |
| Background jobs | Celery | Import processing, notification and report tasks |
| Object storage | S3-compatible storage | Durable media and report storage |
| Web server | Nginx | TLS termination/reverse proxy/static delivery, depending on deployment |
| App server | Gunicorn for HTTP; ASGI server for Channels | Production process management |
| Containers | Docker | Reproducible application and deployment environments |
| CI/CD | GitHub Actions or equivalent | Automated checks and controlled deployment |
| Monitoring | Structured logs + error monitoring + uptime checks | Production diagnostics and alerting |

Use supported, security-maintained versions at implementation time. Pin backend dependencies in a lock/requirements file and frontend dependencies in `package-lock.json`. Do not use floating production dependency versions.

## 4.3 Repository structure

Recommended monorepo:

```text
 event-raffle-platform/
 ├── apps/
 │   ├── api/
 │   │   ├── config/
 │   │   ├── accounts/
 │   │   ├── organizations/
 │   │   ├── events/
 │   │   ├── raffles/
 │   │   ├── participants/
 │   │   ├── prizes/
 │   │   ├── draws/
 │   │   ├── sponsors/
 │   │   ├── claims/
 │   │   ├── audit/
 │   │   ├── notifications/
 │   │   ├── subscriptions/
 │   │   ├── common/
 │   │   ├── manage.py
 │   │   └── pyproject.toml
 │   └── web/
 │       ├── public/
 │       ├── src/
 │       │   ├── app/
 │       │   ├── components/
 │       │   ├── features/
 │       │   │   ├── auth/
 │       │   │   ├── organizations/
 │       │   │   ├── events/
 │       │   │   ├── participants/
 │       │   │   ├── prizes/
 │       │   │   ├── raffles/
 │       │   │   ├── draw-studio/
 │       │   │   ├── projector/
 │       │   │   ├── claims/
 │       │   │   └── reports/
 │       │   ├── lib/
 │       │   ├── routes/
 │       │   └── styles/
 │       ├── package.json
 │       └── tsconfig.json
 ├── infra/
 │   ├── docker/
 │   ├── nginx/
 │   ├── deploy/
 │   └── monitoring/
 ├── docs/
 │   ├── PRD.md
 │   ├── TRD.md
 │   ├── API.md
 │   ├── DATA_MODEL.md
 │   └── RUNBOOK.md
 ├── scripts/
 ├── .env.example
 ├── .gitignore
 ├── docker-compose.yml
 └── README.md
```

This roadmap document can remain the master project document. The suggested `docs/` files are optional later extracts; they are not required to begin development.

## 4.4 Multi-tenancy strategy

### Recommended initial approach: shared database, shared schema, tenant-owned rows

Every organisation-owned resource must have an `organization_id` or belong to a parent record that is itself tenant-scoped. All API queries must be filtered by the authenticated user's active organisation and membership.

Rules:

1. Resolve active organisation from a validated membership, not from an untrusted client-supplied ID alone.
2. Scope every queryset by organisation.
3. Validate that parent and child records belong to the same organisation.
4. Enforce object-level permissions for event-specific roles.
5. Do not rely on hidden frontend navigation as access control.
6. Use database constraints and transactions to prevent cross-tenant references.
7. Add automated tests that attempt cross-tenant reads and writes on every sensitive resource.
8. Consider PostgreSQL Row-Level Security as defence in depth after application scoping is established and tested.

### Tenant boundary example

```text
User
  └── Membership (role, status)
        └── Organization
              └── Event
                    └── Raffle
                          ├── Participant / Ticket
                          ├── Prize / Round
                          ├── Draw / Audit event
                          └── Claim
```

The platform super administrator has platform-wide operational permissions. Support access to organisation content should be time-limited, approved where appropriate, logged and limited to the required purpose.

## 4.5 Authentication and authorization

### Authentication

For a same-origin deployment, prefer secure server-managed sessions using HttpOnly cookies and CSRF protection. Serve the React app and `/api` behind the same domain/reverse proxy where possible.

Required controls:

- Email verification.
- Password reset with single-use, time-limited tokens.
- Secure password hashing using Django's supported password hashers.
- Session rotation after login and privilege changes.
- HttpOnly, Secure and appropriate SameSite cookie configuration.
- CSRF validation for state-changing requests.
- Login throttling and suspicious activity monitoring.
- Optional MFA for owners, administrators and auditors in a later release or as a P0 requirement for higher-risk deployments.
- Session revocation on user deactivation or password/security events.

If frontend and API must be hosted on different domains, define a deliberate token/session architecture and CORS policy. Do not put long-lived bearer tokens in localStorage.

### Role model

Organisation roles:

- `owner`
- `organization_admin`
- `event_manager`
- `draw_operator`
- `auditor`
- `prize_desk`
- `display_operator`

Platform role:

- `platform_super_admin`

Permissions should be capability-based in backend code, not scattered role-name checks in templates. Event-specific assignment can reduce an organisation-wide role's scope.

### Minimum permission matrix

| Action | Owner | Org admin | Event manager | Draw operator | Auditor | Prize desk | Display operator |
|---|---:|---:|---:|---:|---:|---:|---:|
| Manage organisation | Yes | Limited | No | No | No | No | No |
| Invite users | Yes | Yes | No | No | No | No | No |
| Create event | Yes | Yes | Yes | No | No | No | No |
| Manage participants/prizes | Yes | Yes | Yes | No | Read-only if granted | Limited read | No |
| Configure draw rules | Yes | Yes | Yes | No | Read-only | No | No |
| Start draw | Yes | Yes | Optional | Yes | No | No | No |
| Reveal/hold/break | Yes | Yes | Optional | Yes | No | No | No |
| Approve redraw | Yes | Yes | Optional | No by default | Optional | No | No |
| View audit | Yes | Yes | Limited | Limited | Yes | No | No |
| Verify/claim prize | Yes | Yes | Optional | No | Read-only | Yes | No |
| View projector | Yes | Yes | Yes | Yes | Optional | Optional | Yes |

The final matrix must be confirmed with the organisation pilot. A user may have more than one role, but permission checks must be deterministic and auditable.

## 4.6 Core domain model

### Entity relationship diagram

```mermaid
erDiagram
    USER ||--o{ MEMBERSHIP : has
    ORGANIZATION ||--o{ MEMBERSHIP : contains
    ORGANIZATION ||--o{ EVENT : owns
    EVENT ||--o{ EVENT_STAFF : assigns
    USER ||--o{ EVENT_STAFF : works_on
    EVENT ||--o{ RAFFLE : contains
    RAFFLE ||--o{ RAFFLE_RULE_VERSION : has
    RAFFLE ||--o{ RAFFLE_ROUND : contains
    RAFFLE ||--o{ PARTICIPANT : registers
    PARTICIPANT ||--o{ TICKET : holds
    RAFFLE ||--o{ TICKET : issues
    RAFFLE ||--o{ PRIZE : contains
    RAFFLE_ROUND ||--o{ PRIZE : schedules
    ORGANIZATION ||--o{ SPONSOR : owns
    EVENT ||--o{ SPONSOR : features
    SPONSOR ||--o{ PRIZE_CONTRIBUTION : contributes
    PRIZE ||--o{ PRIZE_CONTRIBUTION : receives
    RAFFLE ||--o{ DRAW : records
    PRIZE ||--o{ DRAW : awarded_as
    TICKET ||--o{ DRAW : selected_for
    DRAW ||--o{ DRAW_AUDIT_EVENT : creates
    DRAW ||--o{ PRIZE_CLAIM : receives
    USER ||--o{ AUDIT_EVENT : performs
    ORGANIZATION ||--o{ AUDIT_EVENT : scopes
```

### Core tables and fields

Field lists below are a logical model, not final Django model code. Add primary keys, timestamps, indexes, check constraints and foreign keys consistently.

#### `users`

- `id` UUID primary key
- `email` unique, normalised
- `password` managed by Django authentication
- `first_name`, `last_name`
- `is_active`, `email_verified_at`
- `last_login`, `created_at`, `updated_at`

#### `organizations`

- `id` UUID primary key
- `name`, `slug`
- `organization_type`
- `country_code`, `timezone`, `default_currency`
- `contact_email`, `contact_phone`
- `logo_asset_id`
- `status` (`trial`, `active`, `suspended`, `closed` or approved equivalent)
- `created_by_id`, `created_at`, `updated_at`

#### `memberships`

- `id` UUID primary key
- `organization_id`, `user_id`
- `role`
- `status` (`invited`, `active`, `suspended`, `removed`)
- `invited_by_id`, `invited_at`, `accepted_at`
- Unique constraint on active membership for organisation/user as appropriate.

#### `events`

- `id`, `organization_id`
- `name`, `slug`, `description`
- `starts_at`, `ends_at`, `timezone`
- `venue_name`, `venue_address`, `country_code`
- `status` (`draft`, `published`, `live`, `completed`, `cancelled`, `archived`)
- `branding_json` or normalised branding fields
- `created_by_id`, `created_at`, `updated_at`

#### `event_staff`

- `id`, `organization_id`, `event_id`, `user_id`
- `event_role`, `status`, `assigned_by_id`, `created_at`
- Unique constraint on event/user/role where appropriate.

#### `raffles`

- `id`, `organization_id`, `event_id`
- `name`, `description`, `currency`
- `status` (`draft`, `ready`, `live`, `completed`, `cancelled`, `archived`)
- `privacy_mode` (`named`, `tickets_only`, or approved variants)
- `current_rule_version_id`
- `created_by_id`, `started_at`, `completed_at`, `created_at`, `updated_at`

#### `raffle_rule_versions`

- `id`, `organization_id`, `raffle_id`, `version_number`
- `rules_json` containing validated settings
- `created_by_id`, `created_at`, `reason`
- Unique constraint on raffle/version number.
- Immutable after a draw references the version; create a new version for any approved change.

#### `participants`

- `id`, `organization_id`, `event_id`, `raffle_id`
- `participant_ref` (internal/public-safe reference)
- `full_name` (nullable for tickets-only entries)
- `email`, `phone` (nullable and access-restricted)
- `notes` (restricted)
- `registration_source` (`manual`, `import`, `public_form`, `integration`)
- `attendance_status`, `eligibility_status`
- `created_at`, `updated_at`

Do not use full name as the primary identity key. Use a stable participant ID. A participant can have multiple tickets. Do not merge two people solely because their names match.

#### `tickets`

- `id`, `organization_id`, `raffle_id`, `participant_id` nullable
- `ticket_number` or `ticket_code`
- `qr_token_hash` nullable
- `status` (`active`, `ineligible`, `withdrawn`, `disqualified`, `void`)
- `eligibility_reason`, `issued_at`, `created_at`
- Unique constraint on raffle/ticket number.

Ticket numbers may be integers for traditional raffle usage. A separate opaque public identifier should be used for QR and external lookup.

#### `prizes`

- `id`, `organization_id`, `raffle_id`, `round_id` nullable
- `name`, `category`, `description`
- `quantity_unit` or one-row-per-prize-instance model
- `value_amount`, `currency`
- `donor_sponsor_id` nullable
- `status`
- `display_order`, `created_at`, `updated_at`

Recommended: represent each independently drawable quantity as a prize instance. If imported quantity is five, create five prize instances linked to a common prize batch/template. This avoids ambiguity about which unit has been awarded.

#### `raffle_rounds`

- `id`, `organization_id`, `raffle_id`
- `name`, `round_order`, `planned_prize_count`
- `status`, `started_at`, `completed_at`
- Unique constraint on raffle/round order.

#### `sponsors`

- `id`, `organization_id`, `name`
- `website`, `contact_name`, `contact_email`, `logo_asset_id`
- `status`, `created_at`, `updated_at`

#### `prize_contributions`

- `id`, `organization_id`, `event_id`, `sponsor_id`, `prize_id`
- `contribution_description`, `declared_value`, `currency`, `created_at`

#### `draws`

- `id`, `organization_id`, `raffle_id`, `round_id`, `prize_id`
- `ticket_id`, `participant_id` nullable
- `draw_sequence`, `status` (`pending_reveal`, `revealed`, `void`, `confirmed` or approved lifecycle)
- `selected_at`, `revealed_at`, `operator_id`
- `rule_version_id`
- `candidate_count`, `candidate_set_digest`
- `algorithm_version`, `commitment_reference`
- `void_reason`, `replaces_draw_id` nullable
- `created_at`

A draw row is never deleted to correct a result. A correction is a new state transition or linked replacement record.

#### `draw_audit_events`

- `id`, `organization_id`, `raffle_id`, `draw_id` nullable
- `event_type`, `event_sequence`
- `actor_id`, `actor_role`
- `occurred_at`, `reason`
- `payload_json` containing minimal, approved event data
- `previous_hash`, `event_hash`, `signature_key_id` where signature is used
- Unique constraint on raffle/event sequence.

#### `prize_claims`

- `id`, `organization_id`, `draw_id`, `prize_id`
- `status` (`pending`, `verified`, `claimed`, `handed_over`, `unclaimed`, `disputed`)
- `verified_by_id`, `verified_at`
- `recipient_name` where needed, acknowledgement reference
- `handover_by_id`, `handed_over_at`, `notes`
- `evidence_asset_id` nullable and access-controlled

#### Supporting tables

- `media_assets`: owner organisation, object key, mime type, size, checksum, visibility and uploader.
- `import_jobs`: file asset, source type, validation results, job state and commit result.
- `notifications`: channel, template, destination reference, status, provider response and retry state.
- `subscriptions` and `invoices`: commercial module, P2.
- `display_pairings`: raffle, token hash, device label, expiry, revocation and last heartbeat.
- `idempotency_keys`: user/operation/key and result reference for sensitive repeated requests.

## 4.7 Data integrity and transaction rules

- Every child record must be validated against its parent organisation.
- Ticket number uniqueness is enforced at database level within a raffle.
- A prize instance may have at most one active draw.
- A raffle cannot start without eligible tickets, drawable prizes and a valid rule snapshot.
- A completed raffle cannot be edited through normal write endpoints.
- Draw execution, prize state change and audit event creation occur inside one database transaction.
- Draw requests use an idempotency key and a row/advisory lock to prevent duplicate concurrent selection.
- Redraw never deletes the prior draw.
- Import append/replace is atomic: either all validated rows are committed or the operation reports a controlled partial/failed state according to the defined import policy.
- Sensitive participant data is not copied into display or analytics payloads unnecessarily.

## 4.8 Draw engine and fairness design

### Draw request lifecycle

```mermaid
sequenceDiagram
    participant Operator
    participant API
    participant DrawService
    participant DB as PostgreSQL
    participant WS as WebSocket
    participant Display as Projector
    Operator->>API: POST /draws/execute + idempotency key
    API->>DrawService: Validate user, tenant, raffle and state
    DrawService->>DB: Begin transaction and lock raffle/prize state
    DrawService->>DB: Load immutable rule version and eligible entries
    DrawService->>DrawService: Select using secure server random source
    DrawService->>DB: Save draw, candidate digest and audit event
    DrawService->>DB: Commit transaction
    API-->>Operator: Committed draw result/reference
    API->>WS: Publish display-safe draw state
    WS-->>Display: New draw state
    Operator->>API: POST /draws/{id}/reveal
    API->>DB: Save reveal event
    API->>WS: Publish reveal payload
    WS-->>Display: Reveal winner and prize
```

### Server-side random selection

Use Python's operating-system-backed cryptographic random source, such as `secrets.randbelow`, to select an index from the eligible candidate list. Do not use `random.random()` for winner selection. Do not accept the selected ticket from the frontend.

Illustrative pseudocode:

```python
import secrets


def choose_winner(eligible_tickets):
    if not eligible_tickets:
        raise NoEligibleEntriesError()
    index = secrets.randbelow(len(eligible_tickets))
    return eligible_tickets[index]
```

This is an illustration of the selection primitive, not the complete transaction implementation. The actual service must validate permissions, raffle state, rule snapshot, prize availability, idempotency and concurrent requests before selection.

### Evidence recorded for each draw

At minimum, record:

- Raffle ID and draw ID.
- Draw sequence and timestamp from the server.
- Operator identity and organisation.
- Prize instance and round.
- Selected ticket and participant reference.
- Rule version and algorithm version.
- Eligible candidate count.
- Canonical digest of the candidate set.
- Previous audit hash and new event hash.
- Void/replacement relationship if applicable.

For higher-assurance public draws, implement a pre-committed random seed protocol reviewed by an independent security specialist. A possible design is to generate a secret seed before the draw, publish/record its commitment hash, derive the draw selection from the seed plus a unique draw context, and reveal the seed after the event so a verifier can recompute the output. The candidate set must also be fixed and reproducible. This does not replace an independent audit or legal requirements.

A hash chain provides tamper evidence only when protected against alteration by the same party controlling the database and signing keys. Protect signing keys outside the application database, restrict audit-table mutation, export signed evidence and retain independent backups. Describe the feature as tamper-evident, not absolutely immutable.

### Eligibility rules to port and test

1. Ticket is active and belongs to the raffle.
2. Ticket is not already a winner when repeat wins are disabled.
3. Participant has not exceeded maximum wins.
4. Participant is not in the configured sit-out window.
5. Participant meets grand-finale eligibility when that rule is enabled.
6. Ticket is not barred from a prize due to a prior void/retry policy.
7. Participant satisfies attendance or registration eligibility if enabled.
8. Prize is available and assigned to an active round.

Define whether a voided winner can win again, whether a voided ticket is excluded from the same prize, and how a participant with multiple tickets is treated. These are product decisions and must be expressed in tests.

## 4.9 Real-time projector architecture

### Pairing

1. Operator selects **Pair projector** in the draw studio.
2. Backend generates a high-entropy, short-lived, single-purpose pairing token.
3. Operator opens a display URL and enters/scans the token.
4. Backend validates and exchanges it for a scoped display session.
5. Display subscribes to a raffle-specific channel.
6. Operator sees a heartbeat status.
7. Token/session can be revoked by an authorised operator.

Do not use an organisation-wide public channel or expose the raffle's full database to the display client.

### Display event payload

Example only:

```json
{
  "type": "draw.revealed",
  "raffle_id": "uuid",
  "draw_id": "uuid",
  "phase": "reveal",
  "prize": {
    "name": "Travel voucher",
    "value": 50000,
    "currency": "KES",
    "donor_display_name": "Sponsor name"
  },
  "winner": {
    "ticket_number": "A-00124",
    "display_name": "J. Otieno"
  },
  "round": {
    "name": "Round 2",
    "sequence": 2,
    "total": 4
  },
  "display_settings": {
    "show_value": true,
    "show_donor": true,
    "show_recent_winners": true
  },
  "sequence": 18,
  "occurred_at": "2026-12-05T17:30:00Z"
}
```

The server must construct this allow-listed payload. Do not serialise a full Participant, Ticket, Draw or Raffle model and hope the frontend hides sensitive fields.

### Reconnection

- Include a monotonically increasing display state sequence.
- On reconnect, client requests a fresh current display snapshot.
- Ignore stale messages with lower sequence numbers.
- Show a clear disconnected state to the operator.
- Keep the projector display read-only; it cannot select a winner.

## 4.10 API design

Use a versioned base path: `/api/v1/`.

### Authentication and organisation endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register/` | Create account |
| POST | `/auth/login/` | Authenticate |
| POST | `/auth/logout/` | Revoke session |
| POST | `/auth/verify-email/` | Verify email token |
| POST | `/auth/password-reset/` | Request password reset |
| POST | `/auth/password-reset/confirm/` | Complete reset |
| GET | `/me/` | Current user profile |
| GET | `/organizations/` | Organisations accessible to current user |
| POST | `/organizations/` | Create organisation |
| GET/PATCH | `/organizations/{id}/` | Read/update organisation |
| GET/POST | `/organizations/{id}/members/` | List/invite members |
| PATCH/DELETE | `/organizations/{id}/members/{member_id}/` | Update/deactivate membership |

### Event and raffle endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET/POST | `/organizations/{org_id}/events/` | List/create events |
| GET/PATCH | `/events/{event_id}/` | Read/update event |
| POST | `/events/{event_id}/archive/` | Archive event |
| GET/POST | `/events/{event_id}/raffles/` | List/create raffles |
| GET/PATCH | `/raffles/{raffle_id}/` | Read/update raffle |
| POST | `/raffles/{raffle_id}/duplicate/` | Duplicate configuration |
| POST | `/raffles/{raffle_id}/readiness-check/` | Validate readiness |
| POST | `/raffles/{raffle_id}/lock/` | Lock configuration for live draw |
| POST | `/raffles/{raffle_id}/complete/` | Complete raffle |

### Participant and ticket endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET/POST | `/raffles/{raffle_id}/participants/` | List/create participants |
| POST | `/raffles/{raffle_id}/participants/import/` | Upload import file and create validation job |
| GET | `/imports/{job_id}/` | Read import preview/results |
| POST | `/imports/{job_id}/commit/` | Commit validated import |
| GET/POST | `/raffles/{raffle_id}/tickets/` | List/create tickets |
| POST | `/raffles/{raffle_id}/tickets/ranges/` | Create validated ticket range |
| PATCH | `/tickets/{ticket_id}/eligibility/` | Change eligibility with reason |

### Prize, round and sponsor endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET/POST | `/raffles/{raffle_id}/prizes/` | List/create prize instances |
| POST | `/raffles/{raffle_id}/prizes/import/` | Import prizes |
| PATCH/DELETE | `/prizes/{prize_id}/` | Update/delete where lifecycle permits |
| GET/POST | `/raffles/{raffle_id}/rounds/` | List/create rounds |
| POST | `/raffles/{raffle_id}/rounds/plan/` | Plan rounds by configured rule |
| PATCH | `/rounds/{round_id}/` | Update round |
| GET/POST | `/events/{event_id}/sponsors/` | List/create sponsors |
| POST | `/media/presign/` | Request controlled media upload URL, if using direct object upload |

### Draw, display, claims and audit endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/raffles/{raffle_id}/draws/execute/` | Execute server-side draw |
| POST | `/draws/{draw_id}/reveal/` | Reveal committed winner to audience |
| POST | `/draws/{draw_id}/void/` | Void a draw with reason/approval |
| POST | `/draws/{draw_id}/approve-void/` | Approve void where dual control is enabled |
| GET | `/raffles/{raffle_id}/draws/` | List draw history |
| GET | `/raffles/{raffle_id}/audit/` | Read audit trail |
| POST | `/raffles/{raffle_id}/audit/verify/` | Verify audit chain/evidence |
| POST | `/raffles/{raffle_id}/display-pairings/` | Create projector pairing |
| POST | `/display-pairings/exchange/` | Exchange pairing token |
| DELETE | `/display-pairings/{id}/` | Revoke display pairing |
| GET/POST | `/draws/{draw_id}/claims/` | Read/create claim |
| PATCH | `/claims/{claim_id}/` | Update verification/handover state |
| GET | `/events/{event_id}/reports/summary/` | Event summary KPIs |
| GET | `/raffles/{raffle_id}/exports/results/` | Export results |
| GET | `/raffles/{raffle_id}/exports/audit/` | Export audit report |

### API conventions

- Use UUIDs for internal IDs.
- Use ISO 8601 timestamps in UTC; retain event timezone for display.
- Use decimal values for money, never binary float.
- Apply pagination to collection endpoints.
- Apply filtering and sorting through documented query parameters.
- Return stable machine-readable error codes.
- Use request IDs for support diagnostics.
- Use idempotency keys for draw execution, import commit, payment and other repeat-sensitive actions.
- Generate and publish an OpenAPI schema.
- Do not expose database IDs or sensitive participant identifiers unnecessarily on public endpoints.

### Example draw execution request

```http
POST /api/v1/raffles/9c.../draws/execute/
Idempotency-Key: 6f8f...
Content-Type: application/json
```

```json
{
  "round_id": "b1...",
  "prize_id": "f2...",
  "operator_note": "AGM draw"
}
```

The server chooses the winner. The request must not accept `winner_ticket_id`, `winner_name`, `random_number` or a client-generated candidate pool as authoritative input.

## 4.11 Import/export requirements

### Supported formats

- CSV.
- XLSX.
- XLS only where the selected parser safely supports it.

### Import process

1. Upload file to private storage or a controlled temporary area.
2. Create an import job.
3. Validate file size, MIME type, extension, workbook structure and allowed columns.
4. Detect header aliases and optionally header row position.
5. Parse and normalise values.
6. Validate required fields, ticket uniqueness, numeric values and quantity.
7. Generate row-level errors and warnings.
8. Present preview and counts to user.
9. User chooses append or replace where supported.
10. Commit in a transaction or defined batch process.
11. Store import summary and uploader audit event.
12. Delete temporary source files according to retention policy.

Never trust the browser-only preview. The server must repeat all validation at commit time.

### Export process

- Build export from authorised server-side queries.
- Apply tenant and role permissions.
- Exclude private fields unless explicitly authorised and required.
- Add export generation time, event, raffle, timezone and filter metadata.
- Store large exports as private objects with expiring download links.
- Record export activity in audit logs for sensitive reports.

## 4.12 Media storage

Store media outside PostgreSQL. The database contains metadata and object keys.

Supported categories:

- Organisation/event logos.
- Sponsor logos.
- Audio files.
- Import source files while processing.
- Generated Excel/CSV/PDF reports.
- Optional claim evidence.

Controls:

- Validate file extension and MIME type; do not rely on client MIME alone.
- Limit file size and image dimensions.
- Generate internal filenames/object keys.
- Scan uploads where a malware scanning service is available.
- Use private buckets by default.
- Serve public display images through short-lived or explicitly public URLs only when configured.
- Do not store large base64 data URLs in raffle JSON columns.
- Apply retention and deletion policies.

## 4.13 Background tasks

Use Celery for:

- Import processing for large spreadsheets.
- Email/SMS notification delivery.
- PDF and large report generation.
- Expiring temporary uploads and pairing tokens.
- Scheduled reminder notifications.
- Subscription renewal tasks in a later release.
- Backup verification/monitoring jobs where appropriate.

Tasks must be retry-safe and idempotent. Record task state and failures. Do not run the draw selection itself as an untracked background task; the draw request should return only after the authoritative draw transaction commits.

## 4.14 Application configuration

Use environment variables, not hard-coded secrets.

Example `.env.example`:

```dotenv
# Application
DJANGO_SETTINGS_MODULE=config.settings.local
DJANGO_SECRET_KEY=replace-me
DJANGO_DEBUG=true
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
APP_BASE_URL=http://localhost:5173
API_BASE_URL=http://localhost:8000
TIME_ZONE=UTC

# PostgreSQL
POSTGRES_DB=eventraffle
POSTGRES_USER=eventraffle
POSTGRES_PASSWORD=replace-me
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DATABASE_URL=postgresql://eventraffle:replace-me@localhost:5432/eventraffle

# Redis
REDIS_URL=redis://localhost:6379/0
CELERY_BROKER_URL=redis://localhost:6379/1
CELERY_RESULT_BACKEND=redis://localhost:6379/2

# Email
EMAIL_HOST=
EMAIL_PORT=587
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
DEFAULT_FROM_EMAIL=

# Object storage
OBJECT_STORAGE_ENDPOINT=
OBJECT_STORAGE_BUCKET=
OBJECT_STORAGE_ACCESS_KEY=
OBJECT_STORAGE_SECRET_KEY=
OBJECT_STORAGE_REGION=

# Security / monitoring
SENTRY_DSN=
CSRF_TRUSTED_ORIGINS=http://localhost:5173,http://localhost:8000
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

This file contains placeholders only. Use a secrets manager or protected deployment environment for real credentials. Never commit `.env`.

---

# 5. Non-Functional Requirements

## 5.1 Security

- Enforce tenant isolation on every API endpoint and background task.
- Use secure authentication/session settings.
- Apply CSRF protection to cookie-authenticated state-changing requests.
- Restrict CORS to known frontend origins.
- Use HTTPS everywhere outside local development.
- Protect secrets and signing keys outside source control and the main application database.
- Use least-privilege database and object-storage credentials.
- Validate all input on the backend.
- Escape output and prevent stored/reflected XSS.
- Use ORM parameterisation; never build SQL by string concatenation with untrusted values.
- Apply rate limiting to login, public registration, QR lookup and token exchange.
- Restrict media upload type, size and visibility.
- Audit privilege changes, support access, exports, draw actions and claims.
- Perform dependency and container image scans in CI.
- Conduct security review and penetration testing before high-value or public campaigns.

## 5.2 Privacy and data protection

- Collect only participant data required for event operation.
- Define the organisation's purpose and legal basis for each data category before collection.
- Provide clear registration and privacy notices where public registration is enabled.
- Restrict phone, email, identity and claim evidence fields by role.
- Keep the projector payload separate from administrative data.
- Define retention periods for participant lists, import files, logs, media and claim evidence.
- Provide correction, export and deletion procedures where applicable, while retaining legally required draw/audit records in a controlled form.
- Document processors and third-party providers used for email, SMS, analytics, storage and hosting.
- Conduct a jurisdiction-specific privacy/legal assessment before production deployment.

## 5.3 Reliability and performance

Initial design targets, to be validated under realistic load:

| Area | Initial target |
|---|---|
| Standard API availability | 99.5% monthly for pilot, with improvement path |
| Standard API response | p95 below 500 ms for normal read/write endpoints, excluding imports/reports |
| Projector update | p95 below 1 second on a healthy network after server event |
| Draw commit | Usually below 2 seconds excluding visual animation |
| Import | Must support asynchronous processing for large files and report progress |
| Recovery point objective | Target no more than 24 hours of data loss for initial pilot; tighten based on criticality |
| Recovery time objective | Target service restoration within 4 hours for initial pilot; test and refine |

Targets are planning assumptions, not current guarantees. Establish baselines through load and recovery tests.

## 5.4 Accessibility and browser support

- Responsive company dashboard for desktop, tablet and mobile.
- Draw studio optimised for laptop/desktop operation.
- Projector view optimised for large screens and 16:9 layouts.
- Keyboard navigation and visible focus states.
- Sufficient text contrast and scalable typography.
- Reduced-motion preference for users who do not want animations.
- Test current supported Chrome, Edge, Firefox and Safari versions.

## 5.5 Maintainability

- Keep business logic out of React components and Django views.
- Use domain/service modules for draw logic and eligibility.
- Use migrations for schema changes.
- Use typed frontend API contracts.
- Maintain unit, integration and end-to-end tests.
- Document data model, API, environment setup and deployment procedures.
- Use code review and protected branches.

---

# 6. Frontend Requirements and Screen Map

## 6.1 Public pages

- Landing page.
- Product/pricing page when commercial module is enabled.
- Login and registration.
- Email verification.
- Password reset.
- Public event page.
- Public registration form where enabled.
- Registration/ticket confirmation.
- Public winner verification page only where configured and privacy-approved.

## 6.2 Authenticated application

### Organisation workspace

- Organisation dashboard.
- Organisation profile and branding.
- Members and invitations.
- Roles and permissions.
- Subscription and settings (later phase).

### Event workspace

- Event overview.
- Event settings and branding.
- Event staff.
- Event raffles.
- Participant registration and check-in.
- Sponsor directory.
- Event reports.

### Raffle workspace

Suggested navigation:

1. Overview.
2. Details and rules.
3. Participants and tickets.
4. Prizes.
5. Sponsors.
6. Rounds.
7. Draw studio.
8. Winners and claims.
9. Reports and audit.

## 6.3 Draw studio layout

The live draw screen should prioritise the actions needed during an event:

- Event/raffle identity and live status.
- Projector connection indicator.
- Active round and progress.
- Current/next prize.
- Eligible ticket count.
- Draw/reveal button.
- Hold/reveal state.
- Break/resume controls.
- Recent draw results.
- Redraw action with reason and approval path.
- Emergency stop/pause control.

Destructive actions should not be placed next to the primary Draw action without spacing and confirmation.

## 6.4 Projector screen

- Event name, logo and brand colours.
- Round and prize context.
- Ticket/winner animation.
- Winner reveal.
- Sponsor ribbon/rotation.
- Break screen.
- Finale screen.
- Connection/recovery indicator visible to operator, not necessarily to audience.
- Full-screen mode.
- No administrative navigation, participant directory or private information.

## 6.5 Design system

Create reusable tokens for:

- Brand colours: organisation and event overrides.
- Typography scale.
- Spacing scale.
- Border, shadow and radius.
- Status colours for draft/live/completed/error/warning.
- Buttons and destructive controls.
- Forms and validation messages.
- Tables and import preview.
- Draw stage and projector typography.

Avoid embedding KAAO colours, assets or wording as platform defaults. KAAO should be one organisation's theme configuration, not the product identity for every tenant.

---

# 7. Project Setup: Local Development from Zero

## 7.1 Prerequisites

Install:

- Git.
- Python version supported by the selected Django release.
- Node.js LTS version supported by the selected Vite/React release.
- Docker and Docker Compose plugin.
- PostgreSQL client tools (optional if using containerised PostgreSQL).
- An editor such as VS Code.

Use compatible versions and commit the version files/lockfiles used by the team.

## 7.2 Create the repository

```bash
mkdir event-raffle-platform
cd event-raffle-platform
git init
mkdir -p apps/api apps/web infra/docker infra/nginx docs scripts
```

Add an initial `.gitignore`:

```gitignore
.env
.env.*
!.env.example
.venv/
__pycache__/
*.py[cod]
.pytest_cache/
.coverage
htmlcov/
node_modules/
dist/
.vite/
media/
staticfiles/
*.log
.DS_Store
```

## 7.3 Start the backend

Create a virtual environment:

```bash
python -m venv .venv

# macOS/Linux
source .venv/bin/activate

# Windows PowerShell
.venv\Scripts\Activate.ps1
```

Install the initial backend dependencies. Pin exact versions in the project lock/requirements file after compatibility testing:

```bash
python -m pip install --upgrade pip
pip install django djangorestframework psycopg[binary] django-filter \
  channels channels-redis celery redis drf-spectacular \
  django-storages boto3 pillow gunicorn whitenoise
```

Create the Django project:

```bash
cd apps/api
django-admin startproject config .
python manage.py startapp accounts
python manage.py startapp organizations
python manage.py startapp events
python manage.py startapp raffles
python manage.py startapp participants
python manage.py startapp prizes
python manage.py startapp draws
python manage.py startapp sponsors
python manage.py startapp claims
python manage.py startapp audit
python manage.py startapp notifications
cd ../..
```

The app boundaries can be adjusted as the domain model becomes clearer. Avoid creating empty apps with no ownership or tests; each app should own a defined set of models, services, serializers, permissions and tests.

## 7.4 Start the frontend

```bash
npm create vite@latest apps/web -- --template react-ts
cd apps/web
npm install
npm install react-router-dom @tanstack/react-query zod
npm install -D eslint prettier
cd ../..
```

Recommended frontend foundations:

- React Router for application routes.
- TanStack Query for server state and cache invalidation.
- Zod for client-side form/schema validation where useful.
- A single API client that handles CSRF/session behaviour and standard errors.
- WebSocket client for the projector and draw studio.
- Vitest and React Testing Library for component tests.
- Playwright for end-to-end tests.

## 7.5 Local infrastructure with Docker Compose

Create `docker-compose.yml` in the repository root:

```yaml
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: eventraffle
      POSTGRES_USER: eventraffle
      POSTGRES_PASSWORD: eventraffle_dev_only
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U eventraffle -d eventraffle"]
      interval: 5s
      timeout: 5s
      retries: 10

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    command: ["redis-server", "--appendonly", "yes"]
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 5s
      retries: 10

volumes:
  postgres_data:
  redis_data:
```

These image tags are examples for local development. Review supported versions and security updates before production use.

Start services:

```bash
docker compose up -d postgres redis
docker compose ps
```

## 7.6 Configure Django

Create `.env` from `.env.example` and configure local database and Redis URLs. Add environment variable loading through the configuration library selected by the project; do not commit secrets.

Configure Django settings for:

- Installed apps.
- PostgreSQL database connection.
- Session and CSRF security.
- Allowed hosts.
- CORS for local development only.
- DRF authentication and permission defaults.
- OpenAPI schema.
- Channels Redis layer.
- Celery broker/backend.
- Static and media storage.
- Logging.

Create initial migrations and verify the backend starts:

```bash
cd apps/api
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 0.0.0.0:8000
```

## 7.7 Run the frontend

In another terminal:

```bash
cd apps/web
npm run dev -- --host 0.0.0.0
```

Local URLs:

- Frontend: `http://localhost:5173`
- API: `http://localhost:8000/api/v1/`
- Django admin: `http://localhost:8000/admin/`
- API schema: project-configured OpenAPI route.

## 7.8 First project setup deliverables

Before implementing business features, commit:

- Initial repository and folder structure.
- Django project and React/Vite application.
- Docker Compose for local PostgreSQL and Redis.
- `.env.example` and `.gitignore`.
- Health endpoint.
- Database connectivity check.
- CI workflow for backend and frontend tests/lint.
- Initial architecture decision record.
- README with setup instructions.

---

# 8. Engineering Roadmap: Project Setup to Deployment

The roadmap is ordered by dependency and release readiness. It is not a commitment to a fixed calendar duration. Estimate work after confirming team size, deployment environment and product decisions.

## Phase 0 — Discovery, source preservation and product decisions

### Objectives

- Confirm current raffle behaviour.
- Establish an accepted product scope.
- Identify existing code that can be reused and code that must be replaced.
- Define the first pilot organisation/event.

### Tasks

1. Commit the original HTML file to a source archive branch/tag.
2. Record a working copy and document its current browser/runtime dependencies.
3. Build a feature inventory from the existing source.
4. Write test cases for import, round planning, eligibility, draw, redraw, projector and export logic.
5. Confirm ticket identity rules, repeat winner behaviour and ticket-only behaviour.
6. Confirm whether ticket sales or only free/allocated entries are in first release scope.
7. Confirm user roles and redraw approval policy.
8. Confirm first pilot event and expected participant/prize volumes.
9. Approve PRD priorities and architecture.

### Deliverables

- Approved PRD.
- Existing feature inventory.
- Behavioural test catalogue.
- Initial data dictionary.
- Architecture decision record.
- Pilot acceptance criteria.

### Exit gate

The product owner signs off on draw rules and the P0 feature boundary. No migration begins with ambiguous eligibility rules.

## Phase 1 — Repository, CI and infrastructure foundation

### Objectives

Establish a repeatable developer environment and deployment pipeline skeleton.

### Tasks

1. Create repository and branch policy.
2. Create Django API project.
3. Create React TypeScript project.
4. Add PostgreSQL and Redis through Docker Compose.
5. Create local/staging/production settings separation.
6. Configure formatting, linting and static checks.
7. Configure automated tests in CI.
8. Add health and readiness endpoints.
9. Configure structured logging and request IDs.
10. Add secret scanning and dependency scanning.

### Deliverables

- Developer can launch the API, frontend, PostgreSQL and Redis locally.
- CI runs backend and frontend checks on every pull request.
- No secrets are committed.

### Exit gate

A clean clone can be set up from the README and pass automated checks.

## Phase 2 — Identity, organisation and tenant isolation

### Objectives

Create the multi-company foundation before building tenant data modules.

### Tasks

1. Implement custom user model at the start of the Django project.
2. Implement email verification and password reset.
3. Implement organisation create/read/update operations.
4. Implement memberships and invitations.
5. Implement role/capability permissions.
6. Add active organisation selection.
7. Add organisation-scoped queryset/service helpers.
8. Add audit events for invitations, role changes and deactivation.
9. Add tenant-isolation tests for every API resource pattern.
10. Add platform super-admin controls and restricted support access.

### Deliverables

- A user can register and create an organisation.
- A company owner can invite colleagues.
- Users can switch between organisations they belong to.
- Cross-tenant access tests fail safely with 403/404 according to the resource policy.

### Exit gate

Tenant isolation tests pass before any participant/prize records are introduced.

## Phase 3 — Event and raffle configuration backend

### Objectives

Create the core event and raffle records with validated settings.

### Tasks

1. Implement events and event staff.
2. Implement raffles and raffle lifecycle.
3. Implement versioned rule settings.
4. Implement organisation/event branding references.
5. Implement round model and order.
6. Implement readiness checks.
7. Implement configuration lock after live start.
8. Implement duplication rules.
9. Implement admin interfaces for internal support.
10. Add API and model tests.

### Deliverables

- Organisation can create an event and raffle.
- Raffle settings are stored and versioned.
- Raffle cannot enter ready/live state without required setup.

### Exit gate

All rule settings persist and produce a reproducible configuration snapshot.

## Phase 4 — Participants, tickets and import pipeline

### Objectives

Replace browser-only participant storage with validated backend records.

### Tasks

1. Implement participants and tickets with stable UUIDs.
2. Implement ticket number uniqueness.
3. Implement tickets-only entries.
4. Implement manual ticket and range creation.
5. Implement CSV/XLSX upload and import jobs.
6. Implement header alias detection and row-level validation.
7. Implement preview, append and replace workflows.
8. Implement participant search, filtering and pagination.
9. Implement eligibility states and reason history.
10. Add large-file and malformed-file tests.
11. Add privacy permissions for participant contact fields.

### Deliverables

- Event manager can import participant workbook and correct validation errors.
- Tickets are unique within the raffle.
- Import can be committed and re-opened from another authorised device.

### Exit gate

Import validation and tenant access controls pass; no client-side validation is treated as authoritative.

## Phase 5 — Prizes, sponsors and round planning

### Objectives

Port the existing prize and sponsor workflow.

### Tasks

1. Implement prize batches and prize instances.
2. Implement prize categories, values, donor and currency.
3. Implement prize imports and templates.
4. Implement sponsor records and contributions.
5. Implement media upload for sponsor/event logos.
6. Implement round assignment and planning by value.
7. Implement prize count/value summaries.
8. Add constraints preventing duplicate prize assignment and duplicate draw state.
9. Add import, round planning and sponsor tests.

### Deliverables

- Event manager can load the complete prize inventory.
- Quantity values create drawable prize instances.
- Prizes can be allocated to rounds consistently.

### Exit gate

Every drawable prize instance belongs to the intended raffle and can be traced to its donor/contribution if applicable.

## Phase 6 — Draw engine, server-side fairness and audit

### Objectives

Move draw authority from the browser to the backend.

### Tasks

1. Port current eligibility rules into a dedicated domain service.
2. Define rule semantics for participant identity and multiple tickets.
3. Implement candidate pool calculation on the server.
4. Implement cryptographically secure random selection.
5. Implement database transaction and locking.
6. Implement idempotent draw execution.
7. Implement rule and candidate-set snapshots/digests.
8. Implement append-only draw audit events and hash chaining/signatures as designed.
9. Implement hold/reveal states.
10. Implement void and replacement draw flow.
11. Implement optional two-person approval for redraw.
12. Implement audit verification service and signed evidence export.
13. Add unit, property-based and concurrency tests.

### Deliverables

- Draw can be executed only by an authorised backend request.
- Repeated request does not create duplicate draw.
- Two simultaneous requests do not award the same prize twice.
- Every draw and redraw has traceable evidence.

### Exit gate

Independent review of draw transaction, randomness implementation, eligibility tests and audit design is complete.

## Phase 7 — React dashboard and operator experience

### Objectives

Build the company-facing web application on top of stable APIs.

### Tasks

1. Implement login, account and organisation selection screens.
2. Implement organisation dashboard.
3. Implement member invitation and role screens.
4. Implement event list and event setup wizard.
5. Implement raffle setup and rule editor.
6. Implement participants/tickets table and import preview.
7. Implement prize inventory and sponsors.
8. Implement round planner.
9. Implement draw studio.
10. Implement winner/results and claim screens.
11. Add loading, empty, error and confirmation states.
12. Add responsive layout and accessibility checks.

### Migration approach

Use the original HTML as the behavioural reference. Port one user journey at a time. Do not attempt to wrap the full legacy HTML file inside a React component as the permanent architecture. Extract and test business rules separately from the UI.

### Deliverables

- Organisation can complete the setup workflow through the new web UI.
- Operator can run the draw without using Django admin or editing records manually.

### Exit gate

End-to-end test completes event setup through final draw using the API-backed UI.

## Phase 8 — Projector display and real-time communications

### Objectives

Rebuild the separate projector experience on authenticated real-time services.

### Tasks

1. Implement display pairing token generation/exchange/revocation.
2. Implement Channels consumers and scoped channel groups.
3. Implement display-safe event serializers.
4. Implement server snapshot and sequence handling.
5. Port logo, sponsor, audio and theme display features.
6. Port ticket animation, winner reveal, break and finale screens.
7. Implement display reconnect and resynchronisation.
8. Implement heartbeat and operator status.
9. Test on separate devices and imperfect networks.
10. Verify payload never contains participant phone/email/private fields.

### Deliverables

- Operator and projector can run on separate devices.
- Projector can reconnect after network interruption.
- Projector cannot execute an authoritative draw or retrieve participant data.

### Exit gate

Real-time and privacy tests pass on staging with actual projector hardware/browser.

## Phase 9 — Claims, reports, notifications and analytics

### Objectives

Complete post-draw operations and organisational reporting.

### Tasks

1. Implement winner verification.
2. Implement prize claim and handover records.
3. Implement unclaimed prize reporting.
4. Implement Excel/CSV result exports.
5. Implement audit export and verification summary.
6. Implement event and organisation dashboards.
7. Implement email notifications and delivery tracking.
8. Add SMS provider abstraction if required for pilot.
9. Add report generation background jobs.
10. Add data retention jobs and archive workflows.

### Deliverables

- Event manager can close the event and reconcile all prizes.
- Auditor can verify draw history and export results.

### Exit gate

A full event can be closed with a complete results, audit and prize handover pack.

## Phase 10 — Security hardening, UAT and pilot

### Objectives

Prove the product is safe and operable under event conditions.

### Tasks

1. Conduct tenant-isolation review.
2. Review authentication and permission design.
3. Review API, upload and WebSocket security.
4. Run dependency, container and secret scans.
5. Run load tests using expected participant/prize volumes.
6. Run projector network interruption tests.
7. Test database backup and restore.
8. Test draw concurrency and idempotency.
9. Conduct user acceptance testing with representative company roles.
10. Train pilot organisation administrators and operators.
11. Conduct a rehearsal event with sample data.
12. Fix all critical/high severity defects before production.
13. Obtain legal/privacy review for intended use and jurisdiction.

### Deliverables

- UAT sign-off.
- Security review report.
- Load/recovery test report.
- Operator and admin quick-start guide.
- Pilot go-live checklist.

### Exit gate

No unresolved critical security issue, no known cross-tenant exposure, and all P0 workflows pass in staging rehearsal.

## Phase 11 — Production deployment and handover

### Objectives

Release the platform with monitored services, backups and support procedures.

### Tasks

1. Provision production infrastructure.
2. Configure DNS and TLS.
3. Configure production database, Redis and object storage.
4. Build and scan immutable Docker images.
5. Configure environment secrets.
6. Run migrations through controlled release job.
7. Deploy API, ASGI/WebSocket, Celery worker and frontend.
8. Configure Nginx routes and static/media handling.
9. Run smoke tests.
10. Verify email and notification delivery.
11. Verify backup schedule and restore procedure.
12. Enable monitoring and alerts.
13. Create first organisation and production admin.
14. Monitor pilot event closely.
15. Complete handover and incident runbook.

### Deliverables

- Live production platform.
- Deployment documentation.
- Backup/restore runbook.
- Incident response and support contacts.
- Release version and rollback plan.

### Exit gate

Production smoke tests, security configuration, backup verification and operational ownership are confirmed.

## Phase 12 — Commercial expansion

After the core platform is stable:

- Subscription plans and feature entitlements.
- Usage-based event and participant limits.
- Billing and invoicing.
- White-label themes and custom domains.
- Public registration microsites.
- QR code registration and attendance.
- M-Pesa or other payment integration only after business model and legal review.
- SMS and WhatsApp providers.
- Client agency mode.
- Multi-event analytics.
- External integrations and webhooks.

---

# 9. Testing Strategy

## 9.1 Backend tests

### Unit tests

- Ticket parsing and range validation.
- Header alias detection.
- Prize type and amount normalisation.
- Round planning by value.
- Eligibility calculation.
- Repeat-win and maximum-win rules.
- Sit-out gap rules.
- Grand-finale eligibility.
- Secure random index selection wrapper.
- Hash-chain generation and verification.
- Raffle readiness rules.

### Integration tests

- User registration and email verification.
- Organisation creation and membership.
- Tenant-scoped CRUD for every resource.
- Participant and prize imports.
- Append/replace commit semantics.
- Draw transaction and result persistence.
- Duplicate/idempotent draw request.
- Concurrent draw requests.
- Void and replacement workflow.
- Display pairing and token expiry.
- Audit record creation.
- Claim state transitions.
- Export permission and privacy filtering.

### Security tests

- User from Organisation A cannot read Organisation B data.
- Event staff cannot access unassigned event data.
- Display session cannot call operator/admin APIs.
- Expired/revoked display token is rejected.
- User cannot set own role or organisation ID in request body to gain access.
- Import file cannot use unsafe paths or exceed limits.
- Public QR lookup does not reveal personal data.
- CORS, CSRF and session settings are correct.

## 9.2 Frontend tests

- Authentication and organisation selection.
- Role-aware navigation.
- Event and raffle setup forms.
- Import preview and row error display.
- Prize/round editor.
- Draw button disabled states.
- Hold/reveal workflow.
- Redraw reason/approval dialog.
- Projector view rendering and reconnect.
- Privacy mode and display setting combinations.
- Keyboard controls and responsive states.

## 9.3 End-to-end acceptance scenarios

1. Organisation A registers and creates an event.
2. Organisation B registers and cannot access Organisation A's event.
3. Owner invites an event manager and draw operator.
4. Event manager imports participants with duplicate/malformed rows and receives accurate feedback.
5. Event manager imports prizes and creates rounds.
6. Operator opens draw studio and pairs a second device as projector.
7. Operator executes a draw; projector shows rolling state then winner on reveal.
8. Network is interrupted; projector reconnects and retrieves current display state.
9. Operator voids a draw with reason; original is retained; replacement result is recorded.
10. Prize desk verifies and records handover.
11. Auditor verifies audit records and exports results.
12. Raffle is completed and normal edits are blocked.
13. Backup is restored into a test environment and records are validated.

## 9.4 Load and resilience tests

Test at least:

- Expected participants per raffle.
- Upper expected tickets per participant/list.
- Expected number of prizes and rounds.
- Number of simultaneous dashboard users.
- Number of projector/display connections.
- Bulk import of largest expected workbook.
- Simultaneous draw attempts.
- Redis restart/reconnect.
- API worker restart during an event.
- PostgreSQL backup and restore.
- Temporary object-storage outage.

The product owner must define expected maximum participant, ticket, prize and display volumes before final capacity planning.

---

# 10. CI/CD and Release Management

## 10.1 Branch strategy

Suggested lightweight approach:

- `main`: production-ready code.
- `develop`: integration branch if the team needs one.
- `feature/<short-name>`: feature branches.
- `fix/<short-name>`: defect branches.
- `release/<version>`: release hardening when needed.

Protect `main` with pull-request review and required CI checks.

## 10.2 Pull request checks

Backend:

- Formatting/lint.
- Type checks where configured.
- Unit and integration tests.
- Django system checks.
- Migration consistency check.
- Dependency vulnerability scan.

Frontend:

- ESLint.
- TypeScript check.
- Unit/component tests.
- Production build.
- Dependency scan.

Repository:

- Secret scan.
- Container build scan.
- License/dependency review according to project policy.

## 10.3 Release process

1. Merge reviewed pull request.
2. CI builds immutable frontend/backend images.
3. Run tests and security scans.
4. Publish versioned images/artifacts.
5. Deploy to staging.
6. Run smoke and migration checks.
7. Obtain release approval.
8. Back up production database before risky migrations.
9. Run database migrations as a controlled one-off job.
10. Deploy application services.
11. Run production smoke tests.
12. Monitor error rate, latency, WebSocket health and worker queues.
13. Roll back application image if required; use forward-fix or tested migration recovery for database changes.

## 10.4 Database migration policy

- Review every migration in code review.
- Avoid destructive column/table changes in the same release that removes old code paths.
- Use expand-and-contract migrations for critical data structures.
- Back up before major structural migrations.
- Test migrations against staging-sized data.
- Do not manually alter production tables outside a documented incident procedure.

---

# 11. Deployment Architecture and Production Guide

## 11.1 Deployment topology

Recommended production topology:

```mermaid
flowchart TB
    USER[Users / browsers / projector]
    DNS[DNS]
    CDN[CDN / WAF]
    LB[HTTPS Load Balancer or Nginx]
    WEB[Frontend static assets]
    API[Gunicorn Django API]
    ASGI[ASGI Django Channels service]
    WORKER[Celery workers]
    SCHED[Celery scheduler]
    PG[(Managed PostgreSQL)]
    REDIS[(Managed Redis)]
    S3[(Private object storage)]
    MON[Monitoring and alerting]
    USER --> DNS --> CDN --> LB
    LB --> WEB
    LB --> API
    LB --> ASGI
    API --> PG
    API --> REDIS
    API --> S3
    ASGI --> REDIS
    WORKER --> PG
    WORKER --> REDIS
    WORKER --> S3
    SCHED --> REDIS
    API --> MON
    ASGI --> MON
    WORKER --> MON
```

For an initial pilot, the frontend and backend may be hosted on one carefully configured VPS with PostgreSQL/Redis managed separately or containerised with adequate persistence. For a growing SaaS platform, prefer managed PostgreSQL, managed Redis and object storage with independent backups and access controls.

## 11.2 Production environment separation

Maintain at least:

- **Development:** local developer machines and test data.
- **Staging:** production-like environment for QA/UAT/rehearsal.
- **Production:** live customer data.

Never copy production participant personal data into development. Use synthetic or anonymised test data.

## 11.3 Domain and routing example

A possible routing pattern:

- `app.example.com` — company application.
- `api.example.com` — API if deployed separately; same-origin `/api/` is also valid.
- `display.example.com` — projector route, or `/display/` on the app domain.
- `www.example.com` — marketing site.

These are examples; final domains depend on the product brand and hosting setup.

## 11.4 Production environment variables

Set through deployment secrets/configuration:

- Django secret key.
- Database connection credentials.
- Redis connection credentials.
- Allowed hosts and CSRF trusted origins.
- Email provider credentials.
- Object-storage access credentials.
- Error-monitoring DSN.
- Frontend public API base path.
- Signing key identifiers and private signing key references.
- External notification provider keys.

Never place private signing keys or database credentials in the frontend build.

## 11.5 Production hardening

- HTTPS with automatic certificate renewal.
- Secure cookies and HSTS after validating domain configuration.
- Strict allowed hosts.
- CORS limited to approved origins.
- CSRF configured correctly.
- Non-root containers where practical.
- Read-only filesystem where practical.
- Minimal database and object-storage privileges.
- Private database and Redis network access.
- Firewall rules restricted to required ports.
- Rate limiting at proxy/API level.
- Request/body size limits.
- Upload size/type limits.
- Audit and security logs shipped to protected storage.
- Regular OS, runtime, dependency and container updates.

## 11.6 Backup and disaster recovery

### Backup policy

- Automated PostgreSQL backups.
- Point-in-time recovery where supported and justified.
- Object-storage versioning or protected backup for critical media/audit exports.
- Redis should be treated as recoverable infrastructure, not the system of record.
- Retain backup copies in a separate failure domain/account where possible.
- Encrypt backups and restrict access.

### Recovery drills

At least before production pilot and periodically afterwards:

1. Restore a database backup into an isolated environment.
2. Restore or verify access to object-storage records.
3. Run integrity checks on raffle, draw and audit data.
4. Verify application migrations and login.
5. Record restoration duration and data loss window.
6. Fix gaps and repeat.

A backup is not proven until restoration has been tested.

## 11.7 Monitoring and alerting

Monitor:

- API uptime and error rate.
- API latency and database connection pool.
- Database storage, CPU and connection count.
- Redis memory and availability.
- WebSocket connection count and disconnect rate.
- Celery queue length, task age and failures.
- Import job failures and duration.
- Notification delivery failures.
- Object storage failures.
- Draw execution errors and duplicate/idempotency conflicts.
- Audit verification mismatches.
- Failed logins and suspicious access patterns.

Alert a responsible operator for critical service failure, audit mismatch, queue backlog and backup failure.

## 11.8 Deployment smoke tests

After each production deployment:

- Landing page loads.
- Login works.
- Organisation switch works.
- API health endpoint responds.
- Database read/write health check passes.
- WebSocket connects.
- Static and media assets load.
- Test event creation works in a controlled test tenant.
- Projector pairing flow works.
- Background worker is consuming tasks.
- Error monitoring receives a test event.
- No unexpected migration or permission errors are present.

Do not execute a real production draw as a smoke test. Use a designated test organisation/raffle and synthetic data.

## 11.9 Rollback strategy

- Keep previous immutable application images available.
- Keep a release record and migration notes.
- Roll back application services to the previous image when code regression occurs.
- Prefer backward-compatible migrations.
- Do not automatically roll back destructive schema changes without a tested restoration plan.
- Preserve draw and audit records; never remove operational history as part of rollback.

---

# 12. Legal, Regulatory and Commercial Guardrails

The platform should initially be designed as configurable event software. Whether a particular activity is a permitted raffle, lottery, promotion, prize competition, gambling activity or another regulated activity depends on jurisdiction, entry method, prize structure and how the activity is marketed and operated.

Before enabling paid entry, ticket sales, cash prizes, public promotions or cross-border campaigns:

1. Obtain jurisdiction-specific legal advice.
2. Confirm whether permits, licences, approvals or disclosures are required.
3. Confirm age, eligibility and geographic restrictions.
4. Confirm rules for prize valuation, winner notification and unclaimed prizes.
5. Confirm tax, payment-provider and consumer-protection requirements.
6. Confirm privacy obligations and retention requirements.
7. Configure the platform so prohibited use cases can be disabled by organisation/country/plan.

Do not advertise the platform as legally authorising a raffle. It is a software tool; the customer remains responsible for running an activity lawfully, subject to the final contractual model and applicable law.

---

# 13. Product Analytics and Reporting Specification

## 13.1 Organisation dashboard KPIs

- Total events.
- Active/upcoming/completed events.
- Total raffles.
- Total participants registered/imported.
- Total tickets issued.
- Total prizes and declared value.
- Total draws completed.
- Winner verification rate.
- Prize collection rate.
- Unclaimed prizes.
- Sponsor contributions, where tracked.

## 13.2 Event dashboard KPIs

- Registrations and attendance.
- Eligible participants and tickets.
- Raffle readiness.
- Prize quantity and total value.
- Round draw progress.
- Draw status distribution.
- Winner verification status.
- Prize claim/handover status.

## 13.3 Raffle report

The report should contain:

- Organisation and event identity.
- Raffle configuration and rule version.
- Participant/ticket counts.
- Prize inventory and declared values.
- Round structure.
- Draw sequence and timestamp.
- Prize and selected ticket.
- Winner name only where authorised and not in tickets-only mode.
- Winner status and claim status.
- Voided draws and reasons.
- Replacement draw references.
- Audit verification result and evidence reference.
- Export generation timestamp and exporter identity.

## 13.4 Sponsor report

- Sponsor name.
- Contributed prize(s).
- Declared contribution value.
- Logo/display placements, if tracked.
- Number of displays/rotations, if tracked.
- Event-specific acknowledgement or report notes.

Do not claim sponsorship impressions, reach or audience metrics unless the platform actually measures them.

---

# 14. Risks, Dependencies and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Ambiguous winner eligibility | Disputes and inconsistent results | Approve rules and write tests before migrating draw engine |
| Cross-tenant data exposure | Severe privacy and trust failure | Central tenant-scoping helpers, permissions, automated negative tests and security review |
| Client remains draw authority | Results can be manipulated or inconsistent | Server-side selection and transactional persistence |
| Duplicate draw under concurrency | Multiple winners for one prize | Database locks, uniqueness constraints and idempotency keys |
| Projector exposes private data | Participant privacy incident | Allow-listed display DTO and payload tests |
| Network interruption during event | Display/operator confusion | Snapshot resync, reconnect logic and operator procedure |
| Spreadsheet import mistakes | Incorrect participants/prizes | Preview, row-level validation, append/replace confirmations and rollback-safe commits |
| Large media stored in database | Storage/performance issues | Object storage and media metadata records |
| Unproven backup | Irrecoverable event data | Scheduled backups and periodic restore drills |
| Licensing/business model unclear | Revenue or access-control confusion | Separate authentication from subscription entitlement; decide pricing later |
| Legal status of paid raffles unclear | Regulatory exposure | Disable paid-entry flows until legal review and required controls are complete |
| Scope expansion | Delayed core release | Hold P2 commercial features until core pilot passes |
| Legacy monolithic code | Migration defects | Port one domain at a time with regression tests |

---

# 15. Definition of Done

A feature is complete only when:

- Product acceptance criteria are met.
- Backend validation and permission checks are implemented.
- Tenant isolation is tested.
- Unit/integration tests are included.
- Frontend has loading, success, empty and failure states where applicable.
- Accessibility and responsive behaviour are reviewed.
- API documentation is updated.
- Audit event is present for sensitive actions.
- Logs do not leak passwords, tokens or unnecessary personal data.
- Migrations are reviewed.
- CI passes.
- Staging deployment and acceptance test pass.
- User-facing documentation is updated.

## Production release gate

The first production release requires all of the following:

- [ ] PRD P0 requirements accepted.
- [ ] TRD architecture implemented and reviewed.
- [ ] Organisation and event tenant isolation tests pass.
- [ ] Role/permission tests pass.
- [ ] Import validation tests pass.
- [ ] Draw eligibility and concurrency tests pass.
- [ ] Server-side cryptographic randomness verified in code review.
- [ ] Draw audit and verification tests pass.
- [ ] Projector privacy and reconnect tests pass.
- [ ] Results export and permissions pass.
- [ ] Backup restore test passes.
- [ ] Monitoring and alerting are active.
- [ ] Security review completed and critical/high issues resolved.
- [ ] Legal/privacy review completed for intended use.
- [ ] User acceptance test signed off.
- [ ] Event rehearsal completed.
- [ ] Operator runbook and escalation contacts are available.

---

# 16. Recommended First Development Backlog

The first development cycle should create a thin but complete vertical slice rather than many disconnected screens.

## Epic 1 — Foundation

- [ ] Repository structure and README.
- [ ] Django project and settings.
- [ ] React/Vite project and routing.
- [ ] PostgreSQL and Redis local services.
- [ ] Docker Compose and `.env.example`.
- [ ] CI checks and test framework.
- [ ] Health endpoint and structured logging.

## Epic 2 — Organisation accounts

- [ ] Custom user model.
- [ ] Registration/login/logout.
- [ ] Email verification/password reset.
- [ ] Organisation model and onboarding.
- [ ] Membership and invitation.
- [ ] Role permissions.
- [ ] Tenant-scoped API base classes/services.
- [ ] Cross-tenant negative tests.

## Epic 3 — Event and raffle core

- [ ] Event model and CRUD.
- [ ] Raffle model and lifecycle.
- [ ] Raffle rule versioning.
- [ ] Rounds and readiness check.
- [ ] Organisation/event dashboard shell.
- [ ] API schema and frontend API client.

## Epic 4 — Participants, tickets and prizes

- [ ] Participants and stable identity.
- [ ] Tickets and unique constraints.
- [ ] Tickets-only mode.
- [ ] Spreadsheet import job.
- [ ] Import preview and validation.
- [ ] Prize batches and prize instances.
- [ ] Sponsor records and logo upload.
- [ ] Round allocation and planning.

## Epic 5 — Server-side draw and projector

- [ ] Eligibility domain service.
- [ ] Secure random selection service.
- [ ] Transactional draw endpoint.
- [ ] Idempotency and concurrency locking.
- [ ] Draw audit event and verification.
- [ ] Void/redraw workflow.
- [ ] Display pairing.
- [ ] Channels WebSocket events.
- [ ] Display-safe state serializer.
- [ ] React draw studio and projector.

## Epic 6 — Close-out and production pilot

- [ ] Winner status workflow.
- [ ] Claim/handover tracking.
- [ ] Excel/CSV and audit exports.
- [ ] Event summary dashboard.
- [ ] Notifications needed for pilot.
- [ ] Security and load testing.
- [ ] Staging rehearsal.
- [ ] Production deployment.
- [ ] Backup/restore runbook.
- [ ] Pilot handover.

---

# 17. Decisions Required from the Product Owner

The following decisions affect schema, legal posture and core draw logic. Record the answers in project issues/decision records before the corresponding phase is implemented.

1. **Product name and domain:** What name should appear on the platform and what domain will host it?
2. **Initial customer model:** Is the first release for KAAO and invited organisations, or open self-service registration?
3. **Organisation types:** Which organisation categories should be selectable?
4. **First release event types:** AGM only, or AGM plus corporate events and conferences?
5. **Entry model:** Are all entries free/imported/allocated in the first release, or is paid ticketing required?
6. **Participant identity:** Can one participant have multiple tickets? Can a participant be registered without a name in tickets-only mode?
7. **Eligibility:** Does a previous winner lose all tickets, only the winning ticket, or remain eligible under configurable rules?
8. **Duplicate names:** How will participant records be reconciled when two participants share a name?
9. **Attendance:** Should check-in be mandatory for eligibility?
10. **Redraw approvals:** Does every redraw require a second approver, or only high-value prizes?
11. **Audit assurance:** Is a tamper-evident server audit sufficient for the initial release, or is independent third-party witnessing/verification required?
12. **Projector mode:** Should the display use an unauthenticated public screen after one-time pairing, or require an active display session for the full event?
13. **Notifications:** Which channels are required at launch: email, SMS or WhatsApp?
14. **Hosting:** Which cloud/VPS provider and operating region will be used?
15. **Commercial model:** Subscription per organisation, per event, per draw, or a combination?
16. **Data retention:** How long should participant records, imports, claims and audit evidence be retained?
17. **White-label:** Is custom domain/branding required at launch or in a later paid tier?
18. **Jurisdictions:** Which countries will the platform support at launch?

---

# 18. Recommended Implementation Order

The recommended delivery order is:

1. Preserve and test the existing raffle behaviour.
2. Set up the repository, development services and CI.
3. Implement authentication, organisations, memberships and tenant isolation.
4. Implement event and raffle backend models.
5. Implement participants, tickets, prizes, sponsors and imports.
6. Implement server-side eligibility and winner selection.
7. Implement transactional draw records and tamper-evident audit.
8. Implement the organisation dashboard and draw operator UI.
9. Implement authenticated projector pairing and WebSocket updates.
10. Implement winner verification, claims, exports and reports.
11. Complete security, load, recovery and user acceptance tests.
12. Deploy to production and run a controlled pilot.
13. Add subscriptions, payment integrations, QR registration and white-label features after the core platform is proven.

## Final engineering recommendation

Treat `KAAO 59th AGM Raffle.html` as the working product prototype and source of existing raffle behaviour—not as the production application architecture. The highest-value engineering work is to extract and test the current business rules, establish multi-tenant identity and data isolation, and move draw authority and audit records into the backend. Preserve the familiar draw and projector experience while replacing browser-local persistence and client-controlled selection with secure, central services.

The first production milestone should be a complete KAAO-style AGM workflow running on the new backend. Once that is reliable, the same platform can onboard other companies without creating separate copies of the application.
