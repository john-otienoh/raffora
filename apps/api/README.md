# Raffora API

Django REST Framework backend with the initial company, account, invitation,
membership, and audit flows.

## Local setup

From the repository root:

```bash
uv sync
uv run python apps/api/manage.py migrate --settings=config.settings.development
uv run python apps/api/manage.py runserver --settings=config.settings.development
```

The development settings use SQLite and Django's console email backend. Run
commands from `apps/api/` if the settings module is supplied as
`config.settings.development`; the commands above use the repository root and
the explicit settings module.

Create a platform superuser before using the company console:

```bash
uv run python apps/api/manage.py createsuperuser --settings=config.settings.development
```

When prompted, enter the superuser email and password. The superuser is used
to create and verify companies from `/platform/`.

Verify the API at:

- Health: `http://127.0.0.1:8000/api/v1/health/`
- Schema: `http://127.0.0.1:8000/api/v1/schema/`
- API docs: `http://127.0.0.1:8000/api/v1/docs/`

Run Django checks with:

```bash
uv run python apps/api/manage.py check --settings=config.settings.development
```

Run the API tests:

```bash
uv run python apps/api/manage.py test --settings=config.settings.test
```

The test settings use an in-memory SQLite database, locmem email, and fast
password hashing.

## Implemented company and account flows

- Case-insensitive email sign-in, sign-out, password change, and password reset
- Profile/organisation chooser with automatic routing to a single company
- Platform-only company creation, verification, rejection, suspension, and
  reactivation
- Owner invitation after verification
- Staff invitation, resend, revoke, role changes, and deactivation
- Company dashboard, team, and audit pages
- Role registry for owner, admin, desk, operator, and verifier permissions
- Organisation middleware that denies non-members with a 404
- Audit entries for account, company, invitation, membership, sign-in,
  sign-out, and password events
- Bootstrap 5 templates for the display pages
- Cross-company isolation and lifecycle tests

No public registration is provided. Companies are created by a platform
superuser, and staff are invited by company owners/admins.

## Web routes

| Route | Purpose |
| --- | --- |
| `/accounts/login/` | Sign in |
| `/accounts/logout/` | Sign out |
| `/accounts/profile/` | Profile and company chooser |
| `/accounts/password-change/` | Change password |
| `/accounts/password-reset/` | Request password reset |
| `/accounts/invite/<token>/` | Accept an invitation |
| `/platform/` | Superuser company console |
| `/c/<slug>/` | Company dashboard |
| `/c/<slug>/team/` | Team management |
| `/c/<slug>/audit/` | Company audit log |

The company slug is not a security boundary. Access is enforced by the active
user membership and company status.

## Typical company setup

1. Create a superuser.
2. Open `/platform/` and create a company.
3. Verify the pending company.
4. Enter the owner's email and send the invitation.
5. Open the console email link and set the owner's password.
6. The owner is taken to `/c/<slug>/`.

In development, invitation and password-reset emails appear in the terminal
running Django because the console email backend is enabled.
