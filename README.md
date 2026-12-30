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