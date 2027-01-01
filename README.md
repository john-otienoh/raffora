# Raffora

Raffora is a multi-tenant event technology platform for managing events, registrations, ticketing, raffles, auctions, and real-time displays.

## Architecture

- **Frontend:** Next.js (located in `apps/web/`)
- **Backend:** Django REST Framework (located in `apps/api/`)
- **Database:** PostgreSQL 15+
- **Cache/Queue:** Redis
- **Real-time:** Django Channels
- **Background Jobs:** Celery
- **Containers:** Docker + Docker Compose

## Prerequisites

- Python 3.13
- `uv`
- Docker Desktop with Docker Compose
- Git
- Node.js / Bun (for frontend)

## Quick Start

### 1. Clone the repository

```bash
git clone <repository-url>
cd raffora
uv sync
```

### 2. Run the API

The API includes account authentication, company lifecycle management,
invitations, memberships, audit logging, and Bootstrap display pages.

```bash
uv run python apps/api/manage.py migrate --settings=config.settings.development
uv run python apps/api/manage.py createsuperuser --settings=config.settings.development
uv run python apps/api/manage.py runserver --settings=config.settings.development
```

Development uses SQLite and console email. Open:

- Platform console: `http://127.0.0.1:8000/platform/`
- Sign in: `http://127.0.0.1:8000/accounts/login/`
- Health: `http://127.0.0.1:8000/api/v1/health/`

Run the API tests:

```bash
uv run python apps/api/manage.py test --settings=config.settings.test
```

See [apps/api/README.md](apps/api/README.md) for the full company/auth setup,
routes, and test instructions.