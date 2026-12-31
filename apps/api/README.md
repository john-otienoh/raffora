# Raffora API

The Django REST Framework backend is scoped to the roadmap's Parts 1-3:
foundation, repository structure, and local Django configuration.

## Local setup

From the repository root:

```bash
uv sync
uv run python apps/api/manage.py migrate --settings=config.settings.development
uv run python apps/api/manage.py runserver --settings=config.settings.development
```

Verify the API at:

- Health: `http://127.0.0.1:8000/api/v1/health/`
- Schema: `http://127.0.0.1:8000/api/v1/schema/`
- API docs: `http://127.0.0.1:8000/api/v1/docs/`

Run Django checks with:

```bash
uv run python apps/api/manage.py check --settings=config.settings.development
```
