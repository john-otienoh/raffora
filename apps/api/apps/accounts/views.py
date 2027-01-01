import hashlib
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth import get_user_model
from django.contrib.auth.decorators import login_required
from django.contrib.auth.decorators import login_not_required
from django.contrib.auth.forms import PasswordChangeForm
from django.contrib.auth.views import (
    PasswordResetCompleteView,
    PasswordResetConfirmView,
    PasswordResetDoneView,
    PasswordResetView,
)
from django.db import transaction
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views.decorators.http import require_POST
from django_ratelimit.decorators import ratelimit

from apps.audit.services import record
from apps.organizations.models import Invitation, Membership

from .forms import InvitationPasswordForm, LoginForm


def client_ip(request):
    return request.META.get("REMOTE_ADDR")


@login_not_required
@ratelimit(key="ip", rate="10/m", block=True)
def login_view(request):
    if request.user.is_authenticated:
        return redirect("accounts:profile")

    form = LoginForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        email = form.cleaned_data["email"]
        password = form.cleaned_data["password"]
        user = authenticate(request, username=email, password=password)
        if user is not None:
            login(request, user, backend="apps.accounts.backends.EmailBackend")
            request.session.set_expiry(0 if not form.cleaned_data["remember_me"] else 1209600)
            record(
                actor=user,
                action="account.sign_in",
                target=f"user:{user.pk}",
                ip_address=client_ip(request),
            )
            messages.success(request, f"Welcome back, {user.display_name}.")
            return redirect(request.GET.get("next") or "accounts:profile")

        record(
            actor=None,
            action="account.sign_in_failed",
            target=f"email:{email.lower()}",
            changes={"email": email.lower()},
            ip_address=client_ip(request),
        )
        messages.error(request, "Invalid email or password.")
    return render(request, "accounts/login.html", {"form": form})


@login_required
@require_POST
def logout_view(request):
    record(
        actor=request.user,
        action="account.sign_out",
        target=f"user:{request.user.pk}",
        ip_address=client_ip(request),
    )
    logout(request)
    messages.info(request, "You have been logged out.")
    return redirect("accounts:login")


@login_required
def profile(request):
    memberships = Membership.objects.filter(
        user=request.user,
        is_active=True,
        organisation__status="active",
    ).select_related("organisation")
    if request.user.is_superuser:
        return redirect("organizations:platform")
    if memberships.count() == 1:
        membership = memberships.first()
        return redirect("organizations:dashboard", slug=membership.organisation.slug)
    return render(request, "accounts/profile.html", {"memberships": memberships})


@login_required
def password_change(request):
    form = PasswordChangeForm(request.user, request.POST or None)
    if request.method == "POST" and form.is_valid():
        form.save()
        record(
            actor=request.user,
            action="account.password_changed",
            target=f"user:{request.user.pk}",
            ip_address=client_ip(request),
        )
        messages.success(request, "Your password has been changed.")
        return redirect("accounts:profile")
    return render(request, "accounts/password_change.html", {"form": form})


@login_not_required
@ratelimit(key="ip", rate="10/m", block=True)
def invitation_view(request, token):
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    invitation = get_object_or_404(
        Invitation, token_hash=token_hash, accepted_at__isnull=True, revoked_at__isnull=True
    )
    if invitation.expires_at <= timezone.now():
        messages.error(request, "This invitation has expired.")
        return render(request, "accounts/invitation_invalid.html", status=400)

    if request.user.is_authenticated:
        if request.user.email.lower() != invitation.email.lower():
            messages.error(request, "Sign in with the invited email address.")
            return render(request, "accounts/invitation_invalid.html", status=403)
        user = request.user
    else:
        user = get_user_model().objects.filter(
            email__iexact=invitation.email
        ).first()
        if user is not None:
            messages.info(request, "Sign in with the invited email to accept this invitation.")
            return redirect(f"/accounts/login/?next={request.path}")

    form = InvitationPasswordForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        with transaction.atomic():
            if user is None:
                user = get_user_model().objects.create_user(
                    invitation.email,
                    password=form.cleaned_data["password1"],
                    display_name=invitation.email.split("@", 1)[0],
                    email_verified_at=timezone.now(),
                )
            else:
                user.set_password(form.cleaned_data["password1"])
                user.email_verified_at = timezone.now()
                user.save(update_fields=["password", "email_verified_at", "updated_at"])
            Membership.objects.update_or_create(
                organisation=invitation.organisation,
                user=user,
                defaults={"role": invitation.role, "is_active": True},
            )
            invitation.accepted_at = timezone.now()
            invitation.save(update_fields=["accepted_at"])
            record(
                actor=user,
                organisation=invitation.organisation,
                action="invitation.accepted",
                target=f"invitation:{invitation.pk}",
                changes={"role": invitation.role, "email": invitation.email},
                ip_address=client_ip(request),
            )
            if invitation.role == Membership.Role.OWNER:
                invitation.organisation.status = invitation.organisation.Status.ACTIVE
                invitation.organisation.save(update_fields=["status", "updated_at"])
        login(request, user, backend="apps.accounts.backends.EmailBackend")
        messages.success(request, "Your invitation was accepted.")
        return redirect("organizations:dashboard", slug=invitation.organisation.slug)
    return render(request, "accounts/invitation.html", {"form": form, "invitation": invitation})


@method_decorator(login_not_required, name="dispatch")
@method_decorator(ratelimit(key="ip", rate="5/m", block=True), name="dispatch")
class AccountPasswordResetView(PasswordResetView):
    template_name = "accounts/password_reset.html"
    email_template_name = "accounts/password_reset_email.txt"
    subject_template_name = "accounts/password_reset_subject.txt"
    success_url = "/accounts/password-reset/done/"

    def form_valid(self, form):
        response = super().form_valid(form)
        record(
            actor=None,
            action="account.password_reset_requested",
            target=f"email:{form.cleaned_data['email'].lower()}",
            ip_address=client_ip(self.request),
        )
        return response


@method_decorator(login_not_required, name="dispatch")
class AccountPasswordResetDoneView(PasswordResetDoneView):
    template_name = "accounts/password_reset_done.html"


@method_decorator(login_not_required, name="dispatch")
class AccountPasswordResetConfirmView(PasswordResetConfirmView):
    template_name = "accounts/password_reset_confirm.html"
    success_url = "/accounts/password-reset/complete/"

    def form_valid(self, form):
        response = super().form_valid(form)
        record(
            actor=self.user,
            action="account.password_reset",
            target=f"user:{self.user.pk}",
            ip_address=client_ip(self.request),
        )
        return response


@method_decorator(login_not_required, name="dispatch")
class AccountPasswordResetCompleteView(PasswordResetCompleteView):
    template_name = "accounts/password_reset_complete.html"
