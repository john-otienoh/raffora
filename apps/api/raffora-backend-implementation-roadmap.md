# Raffora Backend Implementation Roadmap & Checklist

**Project:** Raffora  
**Purpose:** Build the production-ready backend for a multi-tenant event technology platform.  
**Architecture:** Next.js frontend + Django REST Framework backend + PostgreSQL.  
**Scope:** From repository/folder initialization through local development, feature completion, testing and production deployment.  
**Payments:** Explicitly excluded from this implementation. Payment integration points may be prepared, but no payment collection or settlement workflow is built in this scope.

---

## 1. Product scope and architecture decisions

### 1.1 Backend responsibilities

Django is the authoritative backend for business rules, permissions and persisted data. The Next.js application is the user interface and must not independently decide financial, ticketing, auction or raffle outcomes.

The backend must provide:

- User accounts, authentication, organisation workspaces and role-based permissions.
- Organisation and event configuration.
- Event registration, attendee management and ticket issuance.
- QR-code ticket validation and event check-in.
- Prize, sponsor and raffle-round management.
- Server-side raffle execution, winner verification, redraws and audit history.
- Auction lots, bidding, closing and settlement records (without payment collection).
- Real-time event, auction, raffle and projector updates.
- Email and optional SMS/WhatsApp notification workflows.
- Imports, exports, dashboards and operational reports.
- Platform administration, audit records, security controls and operational monitoring.

### 1.2 Recommended baseline stack

| Layer | Selected technology | Responsibility |
|---|---|---|
| Language | Python 3.13 | Backend runtime |
| Backend framework | Django 6.1.x | Business logic, ORM, admin and application framework |
| API | Django REST Framework | Versioned REST API |
| API schema | drf-spectacular / OpenAPI | API documentation and client contract |
| Database | PostgreSQL 15+ | System of record; use a currently maintained supported release |
| Database driver | psycopg 3 | PostgreSQL connection |
| Real-time | Django Channels + channels_redis | WebSocket communication |
| Background jobs | Celery | Email, imports, exports and scheduled jobs |
| Queue/cache/channel layer | Redis | Celery broker, cache and Channels layer |
| ASGI server | Daphne | HTTP and WebSocket application server |
| File storage | S3-compatible storage / Cloudflare R2 | Logos, event assets, exports and documents |
| Configuration | Environment variables + django-environ | Environment-specific settings |
| Testing | pytest + pytest-django | Unit, integration and API tests |
| Code quality | Ruff, pre-commit | Formatting, linting and quality checks |
| Containers | Docker + Docker Compose | Reproducible local and production runtime |
| Monitoring | Sentry + structured application logs | Error and operational visibility |

**Version note:** Django 6.1.4 was the latest official release checked on 26 December 2026. Django REST Framework's current package requirements list Django 6.1 as supported. Pin compatible versions in `uv.lock` and upgrade deliberately rather than installing unbounded latest versions on every build. Django 6.1 requires PostgreSQL 15 or newer. Check compatibility for every third-party package before locking the dependency set.

### 1.3 Important architecture decisions

- **Multi-tenancy:** Start with a shared PostgreSQL schema. Every organisation-owned record carries an `organization_id` (directly or through an event). Scope every queryset and service operation to the authenticated user's active organisation. Do not trust a tenant ID supplied by the browser.
- **Authentication:** Django owns authentication and sessions. Use secure, HttpOnly cookies, CSRF protection and explicit CORS rules for the Next.js application. Avoid running Better Auth and Django authentication as competing identity providers.
- **Roles:** Store organisation roles in organisation membership records, not as one global role on the user. Event-specific assignments may narrow permissions further.
- **API:** Use `/api/v1/` as the API prefix. Publish an OpenAPI schema and keep frontend API types generated or checked against it.
- **Business logic:** Put important operations in service functions/use-case modules and transactions, not only in serializers or viewsets.
- **Real-time:** WebSockets notify clients that something changed. The database and authenticated API remain the source of truth.
- **Raffle fairness:** Winner selection runs on the server using Python's cryptographically secure `secrets` module. Log the eligible-entry snapshot, draw configuration, operator, result and any redraw. A browser animation is presentation only; it must never select the winner.
- **Auction integrity:** Validate each bid on the server inside a database transaction while locking the relevant lot. Never rely on a browser clock or displayed current bid.
- **Payments:** Do not implement checkout, gateways, payment webhooks, refunds, payout/settlement processing or subscription billing in this roadmap.

---

## 2. Repository and folder initialization

### 2.1 Recommended repository layout

Use a monorepo if the Next.js frontend and Django API are being developed together. Keep the applications independently deployable.

```text
raffora/
├── apps/
│   ├── web/                         # Next.js frontend (separate implementation)
│   └── api/                         # Django backend
│       ├── manage.py
│       ├── pyproject.toml
│       ├── uv.lock
│       ├── .env.example
│       ├── config/
│       │   ├── __init__.py
│       │   ├── asgi.py
│       │   ├── wsgi.py
│       │   ├── celery.py
│       │   ├── urls.py
│       │   └── settings/
│       │       ├── __init__.py
│       │       ├── base.py
│       │       ├── development.py
│       │       ├── test.py
│       │       └── production.py
│       ├── apps/
│       │   ├── common/
│       │   ├── accounts/
│       │   ├── organizations/
│       │   ├── audit/
│       │   ├── events/
│       │   ├── attendees/
│       │   ├── ticketing/
│       │   ├── sponsors/
│       │   ├── prizes/
│       │   ├── raffles/
│       │   ├── auctions/
│       │   ├── communications/
│       │   ├── media/
│       │   └── reporting/
│       ├── tests/
│       │   ├── factories/
│       │   ├── unit/
│       │   ├── integration/
│       │   ├── api/
│       │   └── security/
│       └── scripts/
├── infra/
│   ├── compose.yaml
│   ├── compose.production.yaml
│   ├── nginx/                        # or Caddy configuration
│   ├── scripts/
│   └── monitoring/
├── docs/
│   ├── architecture.md
│   ├── data-model.md
│   ├── api-conventions.md
│   ├── permissions-matrix.md
│   ├── operations-runbook.md
│   └── decisions/
├── .github/
│   └── workflows/
├── .gitignore
├── .editorconfig
└── README.md
```

If the frontend already lives in a separate repository, create a dedicated `raffora-api` repository and retain the same internal `apps/api` structure without the monorepo wrapper.

### 2.2 Initialize the repository

From a terminal:

```bash
mkdir raffora
cd raffora
git init
mkdir -p apps/api infra/nginx infra/scripts docs .github/workflows
```

Create the Python project with `uv`:

```bash
cd apps/api
uv init --python 3.13
uv python pin 3.13
```

Add the core dependencies (then resolve, test and lock compatible versions):

```bash
uv add "Django>=6.1,<6.2" djangorestframework psycopg[binary] django-environ \
  django-cors-headers django-filter drf-spectacular Pillow django-storages boto3 \
  "channels[daphne]" channels-redis "celery[redis]" whitenoise

uv add --dev pytest pytest-django pytest-cov factory-boy freezegun \
  ruff pre-commit bandit pip-audit
```

Create the Django project and initial apps:

```bash
uv run django-admin startproject config .
mkdir -p apps
# Create each Django app using manage.py startapp, then move it under apps/ and set AppConfig.name.
uv run python manage.py startapp common
```

Create the remaining apps one at a time with `startapp`, move them into `apps/`, add `__init__.py` files and update each app's `AppConfig.name` and `INSTALLED_APPS` entry. Keep the custom user app and model in place before the first migration.

### 2.3 Initialize project standards

- [ ] Add `.gitignore` for `.venv`, `__pycache__`, `.env*` except `.env.example`, local media, test outputs and build artefacts.
- [ ] Add `.editorconfig` for UTF-8, LF endings, final newline and consistent indentation.
- [ ] Add a root `README.md` with project purpose, architecture, setup and commands.
- [ ] Add `docs/architecture.md` and record the key decisions from section 1.3.
- [ ] Add conventional commit naming, for example `feat(raffles): add draw execution service`.
- [ ] Protect the main branch and require CI checks before merging.
- [ ] Never commit `.env`, credentials, private keys, database dumps or production data.

**Completion gate:** A clean clone can install the locked Python dependencies, run Django's system checks and start the initial API service.

---

## 3. Configuration and Django foundation

### 3.1 Environment configuration

Create `.env.example` with names and safe placeholders only:

```dotenv
DJANGO_SETTINGS_MODULE=config.settings.development
DJANGO_SECRET_KEY=replace-me
DJANGO_DEBUG=true
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_URL=postgresql://raffora:raffora_dev@localhost:5432/raffora
REDIS_URL=redis://localhost:6379/0
CELERY_BROKER_URL=redis://localhost:6379/1

FRONTEND_URL=http://localhost:3000
CORS_ALLOWED_ORIGINS=http://localhost:3000
CSRF_TRUSTED_ORIGINS=http://localhost:3000

EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
DEFAULT_FROM_EMAIL=Raffora <no-reply@localhost>

STORAGE_BACKEND=local
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_STORAGE_BUCKET_NAME=
AWS_S3_ENDPOINT_URL=
AWS_S3_REGION_NAME=

SENTRY_DSN=
LOG_LEVEL=INFO
```

- [ ] Load environment values through one configuration layer.
- [ ] Validate required values at startup; fail loudly if production secrets are missing.
- [ ] Keep separate development, test and production settings modules.
- [ ] Set `DEBUG=False` in production; never infer it from a default.
- [ ] Configure `ALLOWED_HOSTS`, CORS and CSRF trusted origins explicitly.
- [ ] Use distinct secrets, databases, Redis instances/namespaces and storage buckets for development, staging and production.

### 3.2 Configure the Django project

- [ ] Set `AUTH_USER_MODEL` to the custom user model before the first migration.
- [ ] Configure PostgreSQL using `psycopg` and persistent database settings.
- [ ] Configure DRF defaults: authentication, permissions, pagination, filtering, throttling and exception handling.
- [ ] Configure `drf-spectacular` and expose schema and Swagger/Redoc pages only in appropriate environments.
- [ ] Configure `django-cors-headers` for the known frontend origins only.
- [ ] Configure static files and `collectstatic`; choose WhiteNoise or object storage/CDN for static assets.
- [ ] Configure media storage using local storage for development and private S3-compatible storage for production.
- [ ] Configure structured logging with request IDs and actor/organisation context where safe.
- [ ] Configure a health endpoint that checks process readiness without exposing secrets or database details.
- [ ] Add a `/api/v1/` URL namespace and a consistent error-response format.

### 3.3 Common API conventions

- [ ] Use plural resource names and consistent HTTP methods/status codes.
- [ ] Use pagination for list endpoints; never return unbounded attendee, ticket or bid collections.
- [ ] Use query filters and search deliberately; index fields used frequently in filters and ordering.
- [ ] Validate request data with serializers and model/service constraints.
- [ ] Use stable public UUIDs for externally referenced records; do not expose sequential database IDs as public identifiers.
- [ ] Add idempotency protection for operations that may be retried, such as ticket import jobs and draw execution requests.
- [ ] Return machine-readable error codes with human-readable messages.
- [ ] Avoid leaking stack traces, SQL, secrets or internal object information to API clients.

**Completion gate:** The application boots against PostgreSQL, `/api/v1/health/` responds, OpenAPI is generated and environment settings are separated.

---

## 4. Accounts, authentication and organisation tenancy

### 4.1 User accounts

Implement the custom user model first.

- [ ] Decide the canonical login identifier (recommended: unique email address).
- [ ] Add email, display name, phone (optional), active status and timestamps.
- [ ] Support account registration/invitation, email verification, login, logout and password reset.
- [ ] Hash passwords using Django's supported password hashers; enable Argon2 after adding the dependency if selected.
- [ ] Use secure password reset tokens and rate-limit authentication endpoints.
- [ ] Record last login and account status changes.
- [ ] Implement session expiry and secure cookie configuration.
- [ ] Add MFA as a later hardening milestone if it is not part of the initial release.
- [ ] Ensure account deactivation does not delete audit history or orphan business records.

### 4.2 Organisation and membership models

Suggested entities:

- `Organization`: name, slug, legal/display details, timezone, country, default currency, logo, status and timestamps.
- `OrganizationMembership`: organization, user, role, membership status, invited_by, joined_at.
- `OrganizationInvitation`: email, role, token hash, expiry, invited_by, accepted_at.
- `OrganizationSettings`: defaults and organisation-level configuration.

Implementation checklist:

- [ ] Allow an authenticated user to create an organisation/workspace.
- [ ] Allow organisation owners/admins to invite, resend, revoke and remove members.
- [ ] Support a user belonging to multiple organisations.
- [ ] Add an active-organisation context to API requests, selected only after verifying membership.
- [ ] Prevent users from accessing an organisation by changing a URL, header or request body value.
- [ ] Enforce tenant filtering in every list, detail, update, delete, export, task and WebSocket path.
- [ ] Add database uniqueness constraints, for example unique organisation slug and unique `(organization, user)` membership.
- [ ] Define data-retention and organisation-deletion behaviour. Prefer soft deletion/deactivation where audit or event records must remain.

### 4.3 Roles and permissions

Start with organisation roles and add event assignments where needed.

| Role | Typical access |
|---|---|
| Platform administrator | Platform-wide operations and support; tightly restricted and audited |
| Organisation owner | Organisation settings, members, events and all organisation operations |
| Organisation administrator | Manage organisation users, settings and events, except ownership transfer/destructive actions where restricted |
| Event manager | Manage assigned events, registrations, tickets, prizes, rounds and event reports |
| Draw operator | Run authorised draws and manage draw execution controls |
| Check-in staff | Search/scan tickets and record check-in |
| Auction manager | Manage assigned auction lots and bidding operations |
| Prize desk officer | Verify winners and record prize handover/claims |
| Auditor / read-only | View permitted event and audit information without changing records |
| Display operator | Access the event display and permitted live-display controls only |

- [ ] Build a permissions matrix and store it in `docs/permissions-matrix.md`.
- [ ] Enforce permissions server-side with DRF permission classes and service-level checks.
- [ ] Deny by default; grant only the minimum required access.
- [ ] Add object-level checks for event assignments and organisation membership.
- [ ] Test every role against both allowed and forbidden actions.
- [ ] Audit privileged actions, role changes, invitations and impersonation/support access.

**Completion gate:** Users can belong to multiple organisations, switch workspaces safely and access only the records/actions permitted by their role. Cross-tenant access tests pass.

---

## 5. Event management

### 5.1 Event domain

Suggested `Event` fields:

- Organisation, name, slug, summary and description.
- Event type/category, venue, address and timezone.
- Start/end date and registration open/close dates.
- Status: `draft`, `published`, `live`, `completed`, `cancelled` or `archived`.
- Branding: logo, primary/secondary colours, banner and public contact details.
- Public visibility and registration settings.
- Created/updated by and timestamps.

### 5.2 Implementation checklist

- [ ] Create, edit, duplicate, publish, unpublish, complete, cancel and archive events.
- [ ] Enforce event slug uniqueness within an organisation.
- [ ] Validate event dates and lifecycle transitions on the backend.
- [ ] Support event-specific staff assignments and role restrictions.
- [ ] Add event branding assets and validate uploaded file type/size.
- [ ] Support event-specific settings for registration, check-in, ticket labels, timezone and public display.
- [ ] Create public read endpoints that expose only intentionally public fields.
- [ ] Add event activity history and audit entries for critical changes.
- [ ] Prevent destructive edits to completed events where those edits would undermine records or auditability.

**Completion gate:** An organisation can create and publish an event, assign event staff and access an appropriately restricted public event record.

---

## 6. Attendees, registration and ticketing (without payment processing)

### 6.1 Attendees and registrations

Suggested entities:

- `Attendee`: organisation/event relationship, name, email, phone (optional), custom fields, consent flags and timestamps.
- `Registration`: event, attendee, registration status, source, submitted_at and reviewed_by where approval is required.
- `TicketType`: event, name, description, quantity/availability rules, sale/registration window and optional display price metadata.
- `Ticket`: event, attendee, ticket type, unique public code, QR token hash, status, issued_at, checked_in_at and check-in operator.
- `CheckInRecord`: ticket, event, gate/device/source, operator, timestamp and outcome.

### 6.2 Registration checklist

- [ ] Build public event registration endpoints with event-specific validation.
- [ ] Support custom registration questions and required/optional field validation.
- [ ] Support manual attendee creation by authorised event staff.
- [ ] Support CSV/XLSX import with preview, field mapping, duplicate detection and row-level error reporting.
- [ ] Run large imports as background jobs; provide job status and downloadable error reports.
- [ ] Provide attendee search, filters, pagination, update and safe removal/deactivation.
- [ ] Capture consent and communication preferences where applicable.
- [ ] Protect personal data in exports and restrict export permissions.

### 6.3 Ticket issuance and check-in checklist

- [ ] Support free registration, invitation tickets and administrator-issued/complimentary tickets.
- [ ] Do not build payment checkout or payment confirmation logic in this phase.
- [ ] Generate non-guessable ticket codes and signed or random QR tokens; store only a token hash where practical.
- [ ] Ensure ticket uniqueness and prevent duplicate issuance for the same registration where rules require it.
- [ ] Provide a ticket verification endpoint that returns only the minimum information needed by check-in staff.
- [ ] Make check-in atomic: a ticket cannot be successfully checked in twice at the same event unless an authorised override is recorded.
- [ ] Support undo/override with reason and actor audit details.
- [ ] Provide attendee and ticket exports.
- [ ] Build QR scanning in the frontend using a browser-compatible QR library; the backend validates the scanned token.
- [ ] Handle offline scanner limitations explicitly. Do not claim offline validation unless a secure synchronisation design has been implemented and tested.

**Completion gate:** A user can register or be imported, receive an issued ticket, have the ticket verified by QR/search and be checked in once, with all actions recorded. No payment gateway is required.

---

## 7. Sponsors, prizes and raffle configuration

### 7.1 Sponsor and prize management

Suggested entities:

- `Sponsor`: organisation/event, name, logo, website, description, display settings and sponsor level.
- `Prize`: event, name, description, category, estimated value (optional), donor/sponsor, quantity, image and status.
- `PrizeAllocation`: prize, round or draw, quantity assigned and allocation status.
- `PrizeClaim`: winner, prize, claim status, verification details, handover details and timestamps.

Checklist:

- [ ] Create, edit, archive and search sponsors.
- [ ] Upload sponsor logos and configure approved display placements.
- [ ] Add prizes manually or by bulk import.
- [ ] Validate prize name, quantity and required allocation fields.
- [ ] Assign prizes to a raffle round/draw and prevent over-allocation.
- [ ] Support display controls for sponsor name, donor, prize value and image.
- [ ] Track prize verification, collection and handover without recording a payment transaction.

### 7.2 Raffle configuration

Suggested entities:

- `Raffle`: event, name, status, rules, eligibility mode and configuration.
- `RaffleRound`: raffle, name, sequence, status, draw settings and timestamps.
- `RaffleEntry`: raffle, attendee/ticket reference, eligibility status and source.
- `DrawExecution`: round, operator, configuration snapshot, status, started/completed timestamps and idempotency key.
- `DrawEntrySnapshot`: immutable list of eligible entry identifiers at draw time.
- `DrawWinner`: draw execution, entry, prize allocation, position, status and verification fields.
- `DrawAuditEvent`: append-only action log with actor, action, reason, timestamp and relevant before/after metadata.

Checklist:

- [ ] Configure one or more raffles per event.
- [ ] Support ticket-based and participant-based eligibility modes.
- [ ] Configure eligibility filters, excluded entries, maximum wins and repeat-winner rules.
- [ ] Support multiple rounds and prize allocations.
- [ ] Validate that the round has a valid prize allocation and eligible entries before execution.
- [ ] Capture an immutable eligible-entry snapshot immediately before drawing.
- [ ] Execute winner selection on the server using `secrets.choice` or an equivalent cryptographically secure selection method.
- [ ] Wrap draw execution in a database transaction and lock the raffle/round so duplicate concurrent requests cannot create conflicting results.
- [ ] Enforce unique winner/entry constraints according to the configured repeat-winner rules.
- [ ] Make draw execution idempotent. A retry of the same request must not silently create a second draw.
- [ ] Record draw configuration, snapshot reference/hash, selected entry, operator, timestamps and execution outcome.
- [ ] Support redraw only through an authorised action that records the previous result, reason, operator and replacement result.
- [ ] Support winner statuses such as pending verification, verified, not present, claimed and void.
- [ ] Keep cancelled/voided results in history; do not delete draw outcomes.
- [ ] Provide an exportable draw report and an audit-verification endpoint/report.
- [ ] Build a public verification view only if the information published does not expose attendee personal data.

**Critical rule:** The frontend may animate a draw, but the chosen winner must come from the backend response. A client-generated random number or browser-side winner selection is not authoritative.

**Completion gate:** An authorised operator can configure a raffle, run one server-authoritative draw, view the winner, verify or redraw with a reason and produce an auditable record. Concurrent and repeat requests are tested.

---

## 8. Auction management (without payment processing)

### 8.1 Auction domain

Suggested entities:

- `Auction`: event, name, opening/closing times, status, rules and display settings.
- `AuctionLot`: auction, title, description, images, lot number, starting bid, bid increment, reserve metadata (optional), close time and status.
- `Bidder`: auction, attendee/user reference, public bidder alias and eligibility status.
- `Bid`: lot, bidder, amount, submitted_at, accepted/rejected status and validation reason.
- `AuctionResult`: lot, winning bid, winner, result status and manual settlement/fulfilment status.
- `AuctionAuditEvent`: append-only action log.

### 8.2 Implementation checklist

- [ ] Create and configure auctions and lots.
- [ ] Validate auction start/end windows and lot status on the server.
- [ ] Register and approve eligible bidders.
- [ ] Apply minimum bid and bid-increment rules server-side.
- [ ] Use a database transaction and row lock when accepting a bid to prevent race conditions.
- [ ] Reject bids after the authoritative close time.
- [ ] Record all accepted and rejected bids with appropriate reasons; do not overwrite bid history.
- [ ] Publish accepted bid/current-leading-bid updates through Channels.
- [ ] Support configurable anti-sniping extensions only if explicitly required; test boundary conditions.
- [ ] Close lots through a server-side scheduled task and ensure closing is idempotent.
- [ ] Record winning bidder and auction outcome.
- [ ] Support manual winner verification and fulfilment status.
- [ ] Provide auction history and reports.
- [ ] Do not capture funds, store payment credentials or claim that a winning bid has been paid.

**Completion gate:** Concurrent bids are correctly ordered and validated, closed lots reject new bids and the result is auditable. No payment processing is included.

---

## 9. Real-time events and projector/display support

### 9.1 Backend real-time design

Use Django Channels with Redis as the channel layer. Authenticate WebSocket connections and authorise access to each event/auction/raffle group before joining it.

Suggested channels/groups:

- `event.{event_uuid}.public` — approved public event status/display updates.
- `event.{event_uuid}.staff` — restricted operational updates.
- `raffle.{raffle_uuid}.display` — draw state and winner reveal data.
- `auction.{auction_uuid}.public` — public lot/bid display updates.

Do not expose private attendee records or staff-only data through public groups.

### 9.2 Checklist

- [ ] Configure ASGI routing and Channels middleware.
- [ ] Configure Redis channel layer in local, staging and production environments.
- [ ] Authenticate each WebSocket connection.
- [ ] Validate event membership or public-display token before group subscription.
- [ ] Define typed/event-versioned payloads.
- [ ] Broadcast only after the database transaction commits (`transaction.on_commit`).
- [ ] Include event IDs, timestamps and sequence/version information to help clients detect missed updates.
- [ ] Reconcile client state from REST endpoints after reconnecting; WebSocket messages are not a durable event log.
- [ ] Implement heartbeat/reconnect behaviour in the frontend.
- [ ] Add rate limits and connection controls.
- [ ] Test cross-tenant WebSocket access and unauthorised group subscriptions.
- [ ] Verify multiple ASGI workers share state through Redis rather than process-local memory.

**Completion gate:** A live draw or auction update reaches only authorised connected clients, and a reconnecting client can reload authoritative state from the API.

---

## 10. Background jobs and communications

### 10.1 Celery setup

Use Celery for tasks that should not block API requests.

Initial task categories:

- Email invitations, verification, password resets and event notifications.
- Registration and attendee imports.
- Large CSV/XLSX exports.
- Ticket generation and batch issue jobs.
- Scheduled auction lot closure and event reminders.
- Cleanup of expired temporary uploads/tokens.
- Periodic operational checks and report generation.

Checklist:

- [ ] Configure Celery app in `config/celery.py` and load it from the Django package.
- [ ] Use Redis as broker; configure result backend only if the application needs it.
- [ ] Run workers separately from the web/ASGI process.
- [ ] Configure retries, backoff, task timeouts, acknowledgement and idempotency deliberately.
- [ ] Use a database outbox/task record for critical notifications where losing the task would be unacceptable.
- [ ] Add Celery Beat only for scheduled jobs; avoid multiple unmanaged schedulers.
- [ ] Monitor failed/retried tasks and expose operational status to administrators.
- [ ] Ensure tasks re-check organisation/event permissions or operate only on trusted internal identifiers.

### 10.2 Notification service

Build a provider-independent notification interface so vendors can be replaced without changing event/raffle/auction logic.

- [ ] Define message templates and event-specific variables.
- [ ] Implement email provider adapter and delivery logging.
- [ ] Add SMS/WhatsApp adapters only when required and approved.
- [ ] Store recipient, channel, template, status, provider reference, attempt count and timestamps.
- [ ] Respect user consent and communication preferences.
- [ ] Avoid sending duplicate notifications on task retries.
- [ ] Do not include secrets, private attendee data or sensitive draw data in message content.

**Completion gate:** Notifications can be queued, delivered through the configured local/provider adapter, retried safely and inspected in delivery logs.

---

## 11. Audit trail, reporting, imports and exports

### 11.1 Audit trail

Create a shared audit service that critical apps call consistently.

- [ ] Record actor, organisation, event, action, object type, object public ID, timestamp, request ID and reason where relevant.
- [ ] Store before/after diffs selectively; exclude passwords, session tokens, QR secrets and other sensitive fields.
- [ ] Make draw, bid and other critical audit events append-only at the application/database permission level.
- [ ] Record privileged actions, exports, role changes, ticket overrides, draw execution/redraws and auction closure.
- [ ] Restrict audit-log read access to appropriate roles.
- [ ] Add retention and archival policy.

A hash chain can help reveal later modification, but it is not a substitute for access controls, backups, independent verification or append-only storage. Document exactly what the integrity check does and does not prove.

### 11.2 Reporting

- [ ] Event registration totals and status breakdown.
- [ ] Attendee and ticket issuance totals.
- [ ] Check-in totals and attendance list.
- [ ] Raffle round status, winners, redraw history and prize claims.
- [ ] Auction lot status, bid history and winning-bid report.
- [ ] Sponsor and prize inventory reports.
- [ ] User activity and audit exports, restricted by permission.
- [ ] Support date range, timezone, filters and pagination.
- [ ] Generate large exports asynchronously and provide expiring download links.
- [ ] Ensure exports are tenant- and role-scoped just like API reads.

### 11.3 Import/export requirements

- [ ] Validate file type, size, encoding and expected columns.
- [ ] Preview import changes before committing where appropriate.
- [ ] Report row-level validation errors.
- [ ] Use transactions or well-defined batch checkpoints; avoid half-written inconsistent imports.
- [ ] Deduplicate using documented matching rules, not a vague name-only comparison.
- [ ] Record who initiated an import/export and when.
- [ ] Protect generated files and expire them after a configured period.

**Completion gate:** Critical activity is auditable, organisation-scoped reports are correct and large imports/exports execute safely in background workers.

---

## 12. File uploads and media management

- [ ] Define allowed file types and maximum sizes for logos, banners, sponsor logos, prize images and documents.
- [ ] Validate extension and actual content type; do not trust browser-provided MIME types alone.
- [ ] Generate safe storage object names; do not use user-provided paths as storage keys.
- [ ] Keep private exports and documents in private buckets.
- [ ] Use short-lived signed upload/download URLs where suitable.
- [ ] Store metadata in PostgreSQL, not binary file content.
- [ ] Configure image resizing/optimisation where needed.
- [ ] Add cleanup for abandoned uploads and expired exports.
- [ ] Consider malware scanning for uploaded documents before public distribution.

**Completion gate:** Approved media can be uploaded and retrieved under the correct organisation/event permissions; private exports are not publicly enumerable.

---

## 13. API integration with Next.js

- [ ] Publish `/api/v1/schema/` and interactive documentation in non-production or protected production access.
- [ ] Define authentication/session and CSRF behaviour for browser requests.
- [ ] Define allowed CORS origins and credential behaviour; do not use wildcard origins with credentials.
- [ ] Use a consistent API client in Next.js and generate types from OpenAPI where practical.
- [ ] Document public endpoints separately from authenticated organisation endpoints.
- [ ] Define WebSocket URLs, authentication and event payload contracts.
- [ ] Add pagination, sorting, filtering and error conventions to `docs/api-conventions.md`.
- [ ] Keep API versioning policy explicit; make breaking changes in a new version or with a documented migration path.
- [ ] Add contract tests for the endpoints used by the frontend.
- [ ] Ensure public event pages cannot enumerate private organisation or attendee information.

---

## 14. Testing and quality gates

### 14.1 Unit and service tests

- [ ] Model constraints and validation.
- [ ] Organisation membership and role permissions.
- [ ] Event lifecycle transitions.
- [ ] Registration validation and duplicate handling.
- [ ] Ticket code generation and check-in rules.
- [ ] Raffle eligibility, snapshot creation, draw selection and redraw rules.
- [ ] Auction bid validation, ordering and close behaviour.
- [ ] Notification idempotency/retry behaviour.
- [ ] Report filters, timezone boundaries and export permissions.

### 14.2 Integration and API tests

- [ ] Authentication, logout, session expiry and password reset.
- [ ] Organisation creation, invitation acceptance and membership changes.
- [ ] All endpoints enforce organisation and event scope.
- [ ] User A cannot view, update, delete or export User B's organisation records.
- [ ] Public endpoints expose only fields intended for public access.
- [ ] File uploads validate type, size and access.
- [ ] WebSocket joins and broadcasts enforce permissions.
- [ ] Celery tasks execute with correct tenant context and idempotency.

### 14.3 Concurrency and integrity tests

These are release blockers for Raffora's core event features.

- [ ] Two simultaneous check-ins cannot create two successful first check-ins for one ticket.
- [ ] Concurrent draw requests cannot produce two conflicting executions for the same round.
- [ ] Retried draw requests return the existing execution rather than silently drawing again.
- [ ] Concurrent bids are ordered and validated under database locks.
- [ ] A bid arriving after the official lot close time is rejected.
- [ ] A task retry does not send duplicate critical messages or issue duplicate tickets.
- [ ] Deleting/deactivating a user does not erase audit history or break required references.

### 14.4 Quality automation

- [ ] Ruff formatting and lint checks.
- [ ] Pytest suite and coverage report.
- [ ] Dependency vulnerability scan (`pip-audit`).
- [ ] Static security scan (`bandit`).
- [ ] Django system checks.
- [ ] Migration consistency check (`makemigrations --check --dry-run`).
- [ ] Build Docker image successfully.
- [ ] Generate OpenAPI schema and verify it is valid.
- [ ] Require all critical CI checks before merge/deploy.

**Release gate:** No known cross-tenant access defect, no failing critical workflow test, and no unresolved high-severity dependency/security issue.

---

## 15. Run Raffora locally

### 15.1 Prerequisites

Install:

- Python 3.13.
- `uv`.
- Docker Desktop with Docker Compose (or PostgreSQL and Redis installed locally).
- Git.
- Node.js/Bun for the separate Next.js frontend.

For Windows development, use PowerShell or WSL2. The commands below assume a Unix-like shell unless stated otherwise.

### 15.2 Local infrastructure with Docker Compose

Create `infra/compose.yaml` with development services for:

- PostgreSQL.
- Redis.
- MinIO (optional S3-compatible local storage).
- Mailpit (optional local email inbox).

Persist data using named volumes. Bind database/Redis ports to localhost only. Add health checks and use a dedicated non-superuser PostgreSQL application account.

From the repository root:

```bash
docker compose -f infra/compose.yaml up -d postgres redis
```

If Compose is run from the root and the compose file uses paths relative to itself, verify the volume and build paths before use.

### 15.3 Configure and migrate the backend

```bash
cd apps/api
uv sync --all-groups
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
```

Edit `.env` for the local database and Redis URLs, then run:

```bash
uv run python manage.py check
uv run python manage.py makemigrations
uv run python manage.py migrate
uv run python manage.py createsuperuser
uv run python manage.py runserver 0.0.0.0:8000
```

Run a Celery worker in a second terminal:

```bash
cd apps/api
uv run celery -A config worker -l INFO
```

Run Celery Beat only if scheduled tasks have been implemented:

```bash
cd apps/api
uv run celery -A config beat -l INFO
```

Run the test suite:

```bash
cd apps/api
uv run pytest
uv run pytest --cov=apps --cov-report=term-missing
uv run ruff check .
uv run ruff format --check .
```

### 15.4 Run the frontend against the API

In a separate terminal:

```bash
cd apps/web
bun install
bun dev
```

Configure the frontend API base URL to `http://localhost:8000/api/v1` and apply the agreed cookie/CSRF or session handling. Confirm the frontend does not contain server secrets and that public and private API calls use the correct credentials policy.

### 15.5 Local smoke-test sequence

- [ ] API health endpoint works.
- [ ] Admin account can log in.
- [ ] Create an organisation and invite a second user.
- [ ] Verify the second user has only the intended role.
- [ ] Create and publish an event.
- [ ] Register/import attendees.
- [ ] Issue free or administrator-created tickets.
- [ ] Verify tickets and perform check-in.
- [ ] Create sponsors and prizes.
- [ ] Configure a raffle, snapshot entries and execute a draw.
- [ ] Verify a winner and test an authorised redraw with reason.
- [ ] Create an auction, submit concurrent test bids and close a lot.
- [ ] Verify the projector receives authorised live updates.
- [ ] Generate reports and exports.
- [ ] Confirm a user in another organisation cannot access any of the above records.

---

## 16. Production deployment

### 16.1 Recommended first production topology

A small initial production deployment can use a Docker-based VPS or managed container environment. Keep the services logically separate even if they initially run on one host.

```text
Internet
   |
DNS + TLS + WAF/CDN
   |
Reverse proxy (Nginx or Caddy)
   |-------------------------|
   |                         |
Next.js web              Django ASGI API
                             |
                   -----------------------
                   |          |          |
               PostgreSQL   Redis     Object storage
                              |
                       Celery workers
                       Celery Beat (one instance)
```

Production services:

- Next.js web container (deployed independently from Django).
- Django ASGI/Daphne API container.
- Celery worker container(s).
- Celery Beat container (single active scheduler unless using a distributed scheduler designed for it).
- Managed or private-network PostgreSQL.
- Private Redis.
- S3-compatible object storage.
- Nginx/Caddy reverse proxy and TLS.
- Sentry and centralised logs.

Do not expose PostgreSQL or Redis directly to the public internet.

### 16.2 Production environment and security

- [ ] Use a dedicated production environment file or secrets manager; never bake secrets into images.
- [ ] Set `DEBUG=False` and a strong, unique `SECRET_KEY`.
- [ ] Set exact `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS` and CORS origins.
- [ ] Configure HTTPS, secure cookies, HSTS after verifying TLS, secure proxy headers and CSRF protection.
- [ ] Configure trusted proxy handling correctly; do not blindly trust arbitrary forwarded headers.
- [ ] Restrict admin access and enforce strong staff authentication.
- [ ] Apply API throttling and login rate limits.
- [ ] Keep database/Redis/object storage private and use least-privilege credentials.
- [ ] Encrypt backups and restrict access to them.
- [ ] Use private buckets for private files and signed URLs for temporary access.
- [ ] Set request body/file size limits at both reverse proxy and application layers.
- [ ] Run dependency and container image scans.
- [ ] Configure Sentry with environment/release identifiers; scrub sensitive request data.
- [ ] Configure log rotation/retention and avoid logging passwords, tokens, QR secrets or private attendee information.

### 16.3 Build and release process

- [ ] Build immutable versioned Docker images in CI.
- [ ] Run lint, tests, security checks and migration checks before publishing the image.
- [ ] Deploy the same tested image to staging and then production.
- [ ] Run migrations as a controlled one-off release step, not from every web/worker container at startup.
- [ ] Collect static assets as part of the release process.
- [ ] Start/restart API, worker and scheduler processes using health-checked deployment configuration.
- [ ] Run a post-deploy smoke test against health, authentication and one read-only endpoint.
- [ ] Verify WebSockets through the actual TLS reverse proxy.
- [ ] Keep a rollback plan for application images and database migrations.
- [ ] Use backward-compatible expand/contract migrations for changes that span multiple releases.

Example production commands (adapt service names and paths to the actual Compose file):

```bash
# Pull/build the release image and start backing services
docker compose -f infra/compose.production.yaml pull
docker compose -f infra/compose.production.yaml up -d postgres redis

# Run migrations as a one-off release task
docker compose -f infra/compose.production.yaml run --rm api \
  python manage.py migrate --noinput

# Collect static files if using Django-managed static storage
docker compose -f infra/compose.production.yaml run --rm api \
  python manage.py collectstatic --noinput

# Start/reconcile application services
docker compose -f infra/compose.production.yaml up -d api worker beat web proxy

# Review service status and logs
docker compose -f infra/compose.production.yaml ps
docker compose -f infra/compose.production.yaml logs --tail=200 api worker
```

Do not use `manage.py runserver` in production. Use Daphne or another correctly configured production ASGI server for the Channels application. Put a reverse proxy in front of Next.js and the API. Configure the proxy to support WebSocket upgrade headers and the required request/body timeouts.

### 16.4 Backups, restore and operational readiness

- [ ] Schedule automated PostgreSQL backups and define retention.
- [ ] Enable point-in-time recovery/WAL archiving where the database provider supports it and the business requires it.
- [ ] Back up object storage or enable versioning/replication for important assets.
- [ ] Encrypt backup data and restrict backup credentials.
- [ ] Perform a restore test into an isolated environment before launch and on a recurring schedule.
- [ ] Define recovery point objective (RPO) and recovery time objective (RTO).
- [ ] Monitor database capacity, connection count, slow queries and storage usage.
- [ ] Monitor Redis memory, queue depth and Celery task failures.
- [ ] Monitor API 4xx/5xx rates, latency, WebSocket disconnects and worker health.
- [ ] Configure uptime/health checks and alert routing.
- [ ] Write a runbook for deploy, rollback, restore, secret rotation, incident response and failed background jobs.
- [ ] Assign an owner for production access and incident response.

### 16.5 Django production checks

Before release, run the deployment checks against production settings:

```bash
python manage.py check --deploy --settings=config.settings.production
```

Review every warning rather than suppressing it automatically. Also verify the deployment against Django's official deployment checklist.

**Production completion gate:** HTTPS is enforced, production settings pass deployment checks, backups and restore have been tested, migrations are controlled, workers and WebSockets are healthy, logs/alerts are active and cross-tenant security tests pass against staging.

---

## 17. Continuous integration and deployment checklist

Create GitHub Actions workflows with the following stages:

### Pull request workflow

- [ ] Checkout and set up the pinned Python version.
- [ ] Install dependencies from `uv.lock`.
- [ ] Start PostgreSQL and Redis service containers.
- [ ] Run Ruff checks.
- [ ] Run Django system checks.
- [ ] Check migration drift.
- [ ] Run pytest with coverage.
- [ ] Generate and validate OpenAPI schema.
- [ ] Run Bandit and dependency audit.
- [ ] Build the backend Docker image.
- [ ] Publish test reports as workflow artefacts.

### Deployment workflow

- [ ] Require a successful main-branch build.
- [ ] Build and push immutable tagged images.
- [ ] Deploy to staging.
- [ ] Run staging smoke and integration tests.
- [ ] Require approval for production deployment if appropriate.
- [ ] Run release migrations once.
- [ ] Deploy application services and run post-deploy health checks.
- [ ] Record release identifier and deployment outcome.

---

## 18. Definition of Done — backend scope (payments excluded)

A backend milestone is not complete merely because its models or endpoints exist. It is complete when its permissions, validation, tests, audit behaviour and operational handling are implemented.

### Foundation

- [ ] Repository, folder structure, dependency lockfile and environment separation are complete.
- [ ] PostgreSQL, Redis, Django, DRF, ASGI and Celery run locally.
- [ ] API conventions, OpenAPI schema and health checks exist.

### Accounts and tenancy

- [ ] Custom user model and authentication flows work.
- [ ] Organisations, memberships and invitations work.
- [ ] Role and object permissions are enforced server-side.
- [ ] Cross-tenant access tests pass for API, exports, tasks and WebSockets.

### Event operations

- [ ] Event CRUD, lifecycle, branding and staff assignments work.
- [ ] Registration, attendee imports and attendee management work.
- [ ] Free/admin-issued ticket generation and QR verification work.
- [ ] Check-in is atomic, auditable and permission-controlled.

### Raffles and prizes

- [ ] Sponsors, prizes and round allocation work.
- [ ] Eligibility rules and immutable entry snapshots work.
- [ ] Server-side draw execution is secure, atomic and idempotent.
- [ ] Winner verification, voiding and authorised redraws are auditable.
- [ ] Public/projector updates never expose private attendee data.

### Auctions

- [ ] Auctions, lots and bidder eligibility work.
- [ ] Bid validation is transactional and race-safe.
- [ ] Auction close and winning-bid records are reliable and auditable.
- [ ] No payment collection or payment status is falsely represented as complete.

### Operations and reporting

- [ ] WebSocket updates and reconnect recovery work.
- [ ] Celery jobs, retries and scheduled work are monitored.
- [ ] Notification delivery logs and consent controls work.
- [ ] Imports, exports, audit logs and reports are tenant-scoped.
- [ ] File storage permissions and expiry rules work.

### Release and production

- [ ] Unit, integration, concurrency, security and API contract tests pass.
- [ ] CI builds and validates the production image.
- [ ] Staging smoke tests pass.
- [ ] Production deployment checks pass.
- [ ] HTTPS, secrets, backups, restore tests, monitoring and rollback process are in place.
- [ ] Operations runbook and technical documentation are current.

---

## 19. Explicitly excluded: payments and monetisation

Do not implement these features in this scope:

- Stripe, M-Pesa/Daraja or other payment gateway integrations.
- Checkout pages or payment collection APIs.
- Payment intents, authorisation/capture, settlement or payout processing.
- Payment provider webhooks and reconciliation.
- Refunds, chargebacks or payment dispute handling.
- Paid ticket checkout and automated ticket issuance after payment.
- Paid auction settlement or collection of winning bids.
- Subscription plans, recurring billing, invoices for SaaS subscriptions or platform billing.

Keep payment functionality out of event, ticket, auction and raffle service logic. When payments are introduced later, add a dedicated payments module with provider adapters, verified webhook processing, idempotency, transaction ledger, reconciliation and explicit links to the ticket/auction order records. Do not store card data.

For this release, supported ticket paths are free registration, invitations, imports and administrator-issued tickets. Auction outcomes can be recorded as awaiting manual fulfilment/settlement without asserting that funds have been received.

---

## 20. Suggested implementation sequence

| Order | Milestone | Depends on | Exit condition |
|---:|---|---|---|
| 01 | Repository and environment setup | — | Fresh clone boots locally |
| 02 | Django foundation, PostgreSQL, DRF, OpenAPI | 01 | Healthy versioned API |
| 03 | Custom user, authentication and organisation tenancy | 02 | Secure multi-organisation accounts |
| 04 | Roles, permissions and audit foundation | 03 | Cross-tenant and role tests pass |
| 05 | Event management and staff assignment | 04 | Event lifecycle complete |
| 06 | Attendees, registration and imports | 05 | Registration workflows complete |
| 07 | Free/admin ticket issuance and QR check-in | 06 | Ticket validation/check-in complete |
| 08 | Sponsors, prizes and allocations | 05 | Prize inventory complete |
| 09 | Raffle configuration and secure draw engine | 07, 08 | Auditable draw and redraw complete |
| 10 | Auctions and transactional bidding | 05, 07 | Auditable auction outcome complete |
| 11 | Channels, live display and real-time updates | 09, 10 | Authorised live updates work |
| 12 | Celery, notifications and scheduled jobs | 02, 05 | Background tasks are reliable |
| 13 | Reporting, exports and operational admin | 05–12 | Required reports are correct |
| 14 | Security hardening, load/concurrency testing | 01–13 | Release gates pass |
| 15 | Docker, CI/CD, staging and production | 14 | Production deployment verified |

**Recommended development order:** Complete tenancy and authorisation before building feature endpoints. Build ticketing before ticket-based raffles. Build the audit foundation before draws and auctions. Add real-time display only after the underlying REST workflows are authoritative and tested.

---

## 21. Official technical references

Use the documentation for the pinned dependency versions when implementing or upgrading:

- [Django downloads and supported releases](https://www.djangoproject.com/download/)
- [Django 6.1 documentation](https://docs.djangoproject.com/en/6.1/)
- [Django deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [Django Channels deployment](https://channels.readthedocs.io/en/stable/deploying.html)
- [Celery with Django](https://docs.celeryq.dev/en/stable/django/first-steps-with-django.html)
- [Celery Redis broker](https://docs.celeryq.dev/en/stable/getting-started/backends-and-brokers/redis.html)
- [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying)
- [Docker Compose documentation](https://docs.docker.com/compose/)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)

---

**End state:** Raffora has a secure, multi-tenant Django backend powering event management, attendee registration, free/admin ticketing, check-in, sponsors, prizes, raffle draws, auctions, live displays, notifications, reporting and auditability. It runs reproducibly on a developer machine and is deployable to production with automated tests, controlled releases, backups and monitoring. Payment functionality remains a separate future milestone.
