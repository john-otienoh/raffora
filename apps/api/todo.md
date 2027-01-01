# Phase 1: Companies, Users and Roles

**Goal:** you (super admin) set up and verify companies, each company works at its own address, and no company can see another's data.

## Decisions

| Topic | Decision |
|---|---|
| Login identifier | Unique email address, case ignored |
| Sign-up | No public registration. You create companies; owners and admins invite their staff |
| Company address | `/c/<slug>/`. No wildcard DNS or certificates, and it works on a venue laptop |
| Roles | One role per company membership. A person may belong to several companies |
| Removal | Users and companies are deactivated, never deleted |
| MFA | Required for super admin from the start; other users later |

The company address is **not** a security measure. Signing in and membership are.

## How a company gets started

1. You create the company and enter the owner's email. Status: **Pending**.
2. You check its details and mark it **Verified**, or **Rejected** with a reason.
3. The owner receives a one-time invitation link.
4. The owner sets a password, which also confirms the email.
5. The company becomes **Active** and the owner starts configuring at `/c/<slug>/`.

You can move an Active company to **Suspended** and back.

## Address map

```
/accounts/login/            /accounts/logout/
/accounts/password-reset/   /accounts/invite/<token>/
/platform/                  super admin console
/c/<slug>/                  company dashboard
/c/<slug>/settings/branding/
/c/<slug>/team/
/c/<slug>/audit/
```

Build in the order below, writing each section's tests as you go.

## 1.1 Custom user model (first)
- [ ] `User` built on `AbstractBaseUser` and `PermissionsMixin`, with its own manager
- [ ] Fields: `email`, `display_name`, `phone` (optional), `is_active`, `is_staff`, `email_verified_at`, `created_at`, `updated_at` (`last_login` comes with Django)
- [ ] `USERNAME_FIELD = "email"`; no username field
- [ ] `email` has `unique=True` plus a `UniqueConstraint(Lower("email"))`
- [ ] Store emails in lowercase; make login ignore case
- [ ] Set `AUTH_USER_MODEL` **before the first migration**
- [ ] Admin screens and forms for the custom model
- [ ] Create your super admin with `createsuperuser`

## 1.2 Audit log
- [ ] `AuditEntry`: company (empty for platform events), actor, copy of actor's email, action, target, changes, IP, time
- [ ] One `record()` helper, called in the same transaction as the change
- [ ] Never log passwords or tokens
- [ ] No editing or deleting through the app or admin

The hash chain is added in Phase 10.

## 1.3 Authentication
Packages: `pip install "django[argon2]" django-axes django-ratelimit django-otp`

- [ ] Login, logout, password change and password reset
- [ ] Same reset response whether or not the email exists
- [ ] Shorten `PASSWORD_RESET_TIMEOUT` (default is 3 days)
- [ ] Argon2 first in `PASSWORD_HASHERS`; enable password validators
- [ ] Rate-limit login, password reset and invitation pages
- [ ] Require login by default with `LoginRequiredMiddleware`
- [ ] Secure, HttpOnly and SameSite cookies, controlled by environment settings
- [ ] Idle session expiry that still lasts through an event
- [ ] Log sign-ins, failures, sign-outs and password changes
- [ ] MFA for the super admin
- [ ] Email to the console in development, an email service in production

## 1.4 Companies and verification
- [ ] `Organisation`: name, unique slug, status, contact email and phone, verified by, verified at, rejection or suspension reason, timestamps
- [ ] `/platform/` console for superusers only: create, verify, reject, suspend, reactivate
- [ ] Slug made from the name; only you can change it
- [ ] One function handles status changes, rejects invalid moves and writes the audit entry
- [ ] Pending, rejected and suspended companies cannot be used

## 1.5 Invitations and email verification
- [ ] `Invitation`: company, email, role, token hash, expiry, accepted, revoked, invited by
- [ ] Random single-use token; store only its hash
- [ ] Expiry (for example 72 hours), resend and revoke
- [ ] Owner invitation sent only after verification
- [ ] A new user sets a password; accepting marks the email verified and creates the membership
- [ ] An existing user must sign in with that email to accept; the link never resets their password
- [ ] A changed email must be verified again

## 1.6 Memberships and roles
- [ ] `Membership`: user, company, role, active flag, timestamps; unique per user and company
- [ ] Permissions defined in one place in code
- [ ] Team page: invite, change role, deactivate
- [ ] Only an owner can grant or remove the owner role; nobody can raise their own role
- [ ] A company always keeps at least one active owner

| Permission | Owner | Admin | Desk | Operator | Verifier |
|---|:-:|:-:|:-:|:-:|:-:|
| Branding and company settings | ✓ | ✓ | | | |
| Manage team (not owners) | ✓ | ✓ | | | |
| Manage owners | ✓ | | | | |
| Configure raffles | ✓ | ✓ | | | |
| Desk number selection | ✓ | ✓ | ✓ | | |
| Run draws | ✓ | ✓ | | ✓ | |
| Verify winners | ✓ | ✓ | | | ✓ |
| View audit log and export | ✓ | ✓ | | | ✓ |

Raffle permissions are defined now and enforced when those features are built.

## 1.7 Keeping companies apart
- [ ] Every company-owned model has a required `organisation` field
- [ ] One mixin or middleware finds the company from the slug, checks membership and status, and sets `request.organisation`
- [ ] Non-members get **404**, so they learn nothing
- [ ] Every query is filtered by company, for example `Raffle.objects.for_org(org)`; never a bare `get(pk=...)`
- [ ] Form and dropdown choices are filtered too
- [ ] The company comes from the address, never from submitted form data
- [ ] Check membership, not only `has_perm` (superusers pass every permission check)
- [ ] Uploads stored per company; private files served only after a permission check
- [ ] The same rule applies later to tasks, exports, the API and WebSockets
- [ ] Your own access to a company dashboard is explicit and logged

## 1.8 Company dashboard and branding
- [ ] After login: one company goes to its dashboard, several to a chooser, you to `/platform/`
- [ ] Dashboard with a setup checklist: branding, team, first raffle
- [ ] `Branding`: logo, primary and accent colours, theme, headline
- [ ] Check logo type and size and re-save it with Pillow; do not accept SVG
- [ ] Accept colours only as hex values

## 1.9 Deactivation
- [ ] No delete action for users or companies
- [ ] Deactivating a membership removes access to that company only
- [ ] Deactivating a user ends all access, including current sessions
- [ ] Suspending a company blocks its members and keeps its data
- [ ] Links to users and companies use `on_delete=PROTECT`
- [ ] For personal data deletion requests, anonymise the person and keep the records

## 1.10 Tests
- [ ] Fixtures: two companies, each with one user per role
- [ ] Every `/c/<slug>/` page, requested by the other company, returns 404; build the list from the URL settings so new pages are included
- [ ] Submitting the other company's IDs changes nothing
- [ ] Each role can and cannot do what the table says
- [ ] Expired, reused and revoked invitations fail
- [ ] Deactivated users and suspended companies are blocked
- [ ] The last owner cannot be removed

## Done when
- [ ] You can create, verify and suspend a company
- [ ] An owner can accept the invitation and reach their own dashboard
- [ ] An owner can invite staff and set branding
- [ ] Two test companies are fully isolated, proven by tests in CI
- [ ] Every account and company change appears in the audit log








Show atleast succes upon verification and also make the unique link sent directly upon creation of company - use maybe django signals or alternative better
Is it possible from the company dashboard to change status to admin if there are two owners. if yes kindly the owner of a comany can only either register desk, operator, verifier
the company should not be able to see logs please so the endpoint "http://127.0.0.1:8000/c/qwerty/audit/" should be retained for the superuser i.e me 
two owner max per company and they can't change their status and they can only either register desk, operator, verifier
admin can only register the two owner per company only 
so that the flow is admin creates - a max of 2 company owners who can create only  desk, operator, verifier