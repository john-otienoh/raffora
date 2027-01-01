import hashlib
import secrets
from datetime import timedelta

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.core.mail import send_mail
from django.db import transaction
from django.http import Http404
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse
from django.utils import timezone
from django.views.decorators.http import require_POST

from apps.audit.models import AuditEntry
from apps.audit.services import record

from .forms import InvitationForm, OrganisationForm, StatusReasonForm
from .models import Invitation, Membership, Organisation
from .services import change_status


def client_ip(request):
    return request.META.get("REMOTE_ADDR")


def superuser_only(view):
    def wrapped(request, *args, **kwargs):
        if not request.user.is_superuser:
            return render(request, "403.html", status=403)
        return view(request, *args, **kwargs)
    return wrapped


def send_owner_invitation_email(request, organisation, email):
    token = secrets.token_urlsafe(16).rstrip("=")
    invitation = Invitation.objects.create(
        organisation=organisation,
        email=email.lower(),
        role=Membership.Role.OWNER,
        token_hash=hashlib.sha256(token.encode()).hexdigest(),
        expires_at=timezone.now() + timedelta(hours=72),
        invited_by=request.user,
    )
    send_mail(
        "Your Raffora company invitation",
        f"Accept your invitation: {request.build_absolute_uri(reverse('accounts:invitation', args=[token]))}",
        None,
        [email.lower()],
        fail_silently=False,
    )
    record(
        actor=request.user,
        organisation=organisation,
        action="invitation.sent",
        target=f"invitation:{invitation.pk}",
        changes={"email": email.lower(), "role": Membership.Role.OWNER},
        ip_address=client_ip(request),
    )
    return invitation


@login_required
@superuser_only
def platform(request):
    organisations = Organisation.objects.all().order_by("-created_at")
    form = OrganisationForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        owner_email = form.cleaned_data["owner_email"]
        organisation = form.save()
        send_owner_invitation_email(request, organisation, owner_email)
        record(
            actor=request.user,
            action="organisation.created",
            target=f"organisation:{organisation.pk}",
            changes={"name": organisation.name, "contact_email": organisation.contact_email},
            ip_address=client_ip(request),
        )
        messages.success(request, "Company created and the owner invitation was sent.")
        return redirect("organizations:platform")
    return render(request, "organizations/platform.html", {
        "organisations": organisations,
        "form": form,
    })


@login_required
@superuser_only
@require_POST
def organisation_status(request, pk, status):
    organisation = get_object_or_404(Organisation, pk=pk)
    form = StatusReasonForm(request.POST)
    reason = form.data.get("reason", "")
    try:
        change_status(organisation, status, request.user, client_ip(request), reason)
    except ValueError as exc:
        messages.error(request, str(exc))
        return redirect("organizations:platform")
    messages.success(request, f"Company changed to {organisation.get_status_display()}.")
    return redirect("organizations:platform")


@login_required
@superuser_only
@require_POST
def send_owner_invitation(request, pk):
    organisation = get_object_or_404(Organisation, pk=pk)
    email = request.POST.get("email", "").lower()
    if not email:
        messages.error(request, "Owner email is required.")
        return redirect("organizations:platform")
    owner_count = organisation.memberships.filter(
        role=Membership.Role.OWNER, is_active=True
    ).count()
    pending_owner_count = organisation.invitations.filter(
        role=Membership.Role.OWNER,
        accepted_at__isnull=True,
        revoked_at__isnull=True,
        expires_at__gt=timezone.now(),
    ).count()
    if owner_count + pending_owner_count >= 2:
        messages.error(request, "A company cannot have more than two owners.")
        return redirect("organizations:platform")
    with transaction.atomic():
        send_owner_invitation_email(request, organisation, email)
    messages.success(request, "Owner invitation sent.")
    return redirect("organizations:platform")


def company_membership(request, slug):
    organisation = get_object_or_404(Organisation, slug=slug)
    membership = get_object_or_404(
        Membership,
        organisation=organisation,
        user=request.user,
        is_active=True,
    )
    if organisation.status != Organisation.Status.ACTIVE:
        raise Http404
    return organisation, membership


@login_required
def dashboard(request, slug):
    organisation, membership = company_membership(request, slug)
    record(
        actor=request.user,
        organisation=organisation,
        action="company.dashboard_accessed",
        target=f"organisation:{organisation.pk}",
        changes={"role": membership.role},
        ip_address=client_ip(request),
    )
    return render(request, "organizations/dashboard.html", {
        "organisation": organisation,
        "membership": membership,
    })


@login_required
def team(request, slug):
    organisation, membership = company_membership(request, slug)
    if membership.role not in {Membership.Role.OWNER, Membership.Role.ADMIN}:
        return render(request, "403.html", status=403)
    form = InvitationForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        token = secrets.token_urlsafe(16).rstrip("=")
        invitation = form.save(commit=False)
        invitation.organisation = organisation
        invitation.token_hash = hashlib.sha256(token.encode()).hexdigest()
        invitation.expires_at = timezone.now() + timedelta(hours=72)
        invitation.invited_by = request.user
        invitation.save()
        send_mail(
            "Your Raffora team invitation",
            request.build_absolute_uri(reverse("accounts:invitation", args=[token])),
            None,
            [invitation.email],
            fail_silently=False,
        )
        record(
            actor=request.user,
            organisation=organisation,
            action="invitation.sent",
            target=f"invitation:{invitation.pk}",
            changes={"email": invitation.email, "role": invitation.role},
            ip_address=client_ip(request),
        )
        messages.success(request, "Invitation sent.")
        return redirect("organizations:team", slug=slug)
    return render(request, "organizations/team.html", {
        "organisation": organisation,
        "membership": membership,
        "memberships": organisation.memberships.select_related("user").order_by("role"),
        "invitations": organisation.invitations.order_by("-created_at"),
        "form": form,
    })


@login_required
@require_POST
def change_member_role(request, slug, membership_id):
    organisation, acting_membership = company_membership(request, slug)
    membership = get_object_or_404(
        Membership, pk=membership_id, organisation=organisation
    )
    if acting_membership.role not in {Membership.Role.OWNER, Membership.Role.ADMIN}:
        return render(request, "403.html", status=403)
    role = request.POST.get("role")
    if role not in Membership.Role.values:
        messages.error(request, "Invalid role.")
        return redirect("organizations:team", slug=slug)
    if role == Membership.Role.OWNER or membership.role == Membership.Role.OWNER:
        messages.error(request, "Owner roles can only be assigned by platform administration.")
        return redirect("organizations:team", slug=slug)
    active_owners = organisation.memberships.filter(
        role=Membership.Role.OWNER, is_active=True
    ).count()
    if (
        membership.role == Membership.Role.OWNER
        and role != Membership.Role.OWNER
        and active_owners <= 1
    ):
        messages.error(request, "A company must keep at least one active owner.")
        return redirect("organizations:team", slug=slug)
    old_role = membership.role
    membership.role = role
    membership.save(update_fields=["role", "updated_at"])
    record(
        actor=request.user,
        organisation=organisation,
        action="membership.role_changed",
        target=f"membership:{membership.pk}",
        changes={"role": {"from": old_role, "to": role}},
        ip_address=client_ip(request),
    )
    return redirect("organizations:team", slug=slug)


@login_required
@require_POST
def deactivate_member(request, slug, membership_id):
    organisation, acting_membership = company_membership(request, slug)
    membership = get_object_or_404(
        Membership, pk=membership_id, organisation=organisation
    )
    if acting_membership.role not in {Membership.Role.OWNER, Membership.Role.ADMIN}:
        return render(request, "403.html", status=403)
    if membership.role == Membership.Role.OWNER:
        messages.error(request, "Owner memberships cannot be changed from the company dashboard.")
        return redirect("organizations:team", slug=slug)
    active_owners = organisation.memberships.filter(
        role=Membership.Role.OWNER, is_active=True
    ).count()
    if membership.role == Membership.Role.OWNER and active_owners <= 1:
        messages.error(request, "A company must keep at least one active owner.")
        return redirect("organizations:team", slug=slug)
    membership.is_active = False
    membership.save(update_fields=["is_active", "updated_at"])
    record(
        actor=request.user,
        organisation=organisation,
        action="membership.deactivated",
        target=f"membership:{membership.pk}",
        changes={"user": membership.user.email, "role": membership.role},
        ip_address=client_ip(request),
    )
    return redirect("organizations:team", slug=slug)


@login_required
@require_POST
def revoke_invitation(request, slug, invitation_id):
    organisation, membership = company_membership(request, slug)
    if membership.role not in {Membership.Role.OWNER, Membership.Role.ADMIN}:
        return render(request, "403.html", status=403)
    invitation = get_object_or_404(
        Invitation, pk=invitation_id, organisation=organisation
    )
    invitation.revoked_at = timezone.now()
    invitation.save(update_fields=["revoked_at"])
    record(
        actor=request.user,
        organisation=organisation,
        action="invitation.revoked",
        target=f"invitation:{invitation.pk}",
        changes={"email": invitation.email},
        ip_address=client_ip(request),
    )
    return redirect("organizations:team", slug=slug)


@login_required
@require_POST
def resend_invitation(request, slug, invitation_id):
    organisation, membership = company_membership(request, slug)
    if membership.role not in {Membership.Role.OWNER, Membership.Role.ADMIN}:
        return render(request, "403.html", status=403)
    invitation = get_object_or_404(
        Invitation, pk=invitation_id, organisation=organisation
    )
    token = secrets.token_urlsafe(16).rstrip("=")
    invitation.token_hash = hashlib.sha256(token.encode()).hexdigest()
    invitation.expires_at = timezone.now() + timedelta(hours=72)
    invitation.accepted_at = None
    invitation.revoked_at = None
    invitation.save()
    send_mail(
        "Your Raffora team invitation",
        request.build_absolute_uri(reverse("accounts:invitation", args=[token])),
        None,
        [invitation.email],
        fail_silently=False,
    )
    record(
        actor=request.user,
        organisation=organisation,
        action="invitation.resent",
        target=f"invitation:{invitation.pk}",
        changes={"email": invitation.email},
        ip_address=client_ip(request),
    )
    return redirect("organizations:team", slug=slug)


@login_required
def audit(request, slug):
    organisation = get_object_or_404(Organisation, slug=slug)
    if not request.user.is_superuser:
        return render(request, "403.html", status=403)
    entries = AuditEntry.objects.filter(organisation=organisation)
    return render(request, "organizations/audit.html", {
        "organisation": organisation,
        "membership": None,
        "entries": entries,
    })
