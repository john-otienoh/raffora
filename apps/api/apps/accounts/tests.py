from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core import mail
from django.test import TestCase
from django.urls import reverse
from django.utils import timezone

from apps.audit.models import AuditEntry
from apps.organizations.permissions import has_permission
from apps.organizations.models import Invitation, Membership, Organisation


class CompanyLifecycleTests(TestCase):
    def setUp(self):
        self.superuser = get_user_model().objects.create_superuser(
            "admin@example.com", "Strong-pass-123"
        )
        self.client.force_login(self.superuser)

    def test_create_verify_invite_and_accept_owner(self):
        response = self.client.post(reverse("organizations:platform"), {
            "name": "Acme Events",
            "contact_email": "contact@acme.test",
            "contact_phone": "",
            "owner_email": "owner@acme.test",
        })
        organisation = Organisation.objects.get(name="Acme Events")
        self.assertEqual(response.status_code, 302)
        self.assertEqual(organisation.status, Organisation.Status.PENDING)

        self.client.post(reverse(
            "organizations:organisation_status",
            args=[organisation.pk, Organisation.Status.VERIFIED],
        ))
        organisation.refresh_from_db()
        self.assertEqual(organisation.status, Organisation.Status.VERIFIED)

        invitation = Invitation.objects.get(organisation=organisation)
        token = mail.outbox[-1].body.split("invite/", 1)[1].strip().rstrip("/")
        self.assertNotIn("=", token)
        self.assertTrue(invitation.token_hash)

        self.client.logout()
        response = self.client.post(
            reverse("accounts:invitation", args=[token]),
            {"password1": "Strong-owner-pass-123", "password2": "Strong-owner-pass-123"},
        )
        self.assertEqual(response.status_code, 302)
        owner = get_user_model().objects.get(email="owner@acme.test")
        organisation.refresh_from_db()
        membership = Membership.objects.get(organisation=organisation, user=owner)
        self.assertEqual(membership.role, Membership.Role.OWNER)
        self.assertEqual(organisation.status, Organisation.Status.ACTIVE)
        self.assertTrue(AuditEntry.objects.filter(action="invitation.accepted").exists())

    def test_create_sends_owner_invitation(self):
        self.client.post(reverse("organizations:platform"), {
            "name": "Direct Invite",
            "contact_email": "contact@direct.test",
            "contact_phone": "",
            "owner_email": "first-owner@example.test",
        })
        organisation = Organisation.objects.get(name="Direct Invite")
        invitation = Invitation.objects.get(organisation=organisation)
        self.assertEqual(invitation.email, "first-owner@example.test")
        self.assertEqual(invitation.role, Membership.Role.OWNER)
        self.assertEqual(len(mail.outbox), 1)

    def test_company_cannot_receive_more_than_two_pending_or_active_owners(self):
        organisation = Organisation.objects.create(
            name="Owner Limit",
            contact_email="limit@example.test",
            status=Organisation.Status.ACTIVE,
        )
        first = get_user_model().objects.create_user(
            "first-owner@example.test", "Strong-pass-123"
        )
        second = get_user_model().objects.create_user(
            "second-owner@example.test", "Strong-pass-123"
        )
        Membership.objects.create(
            organisation=organisation, user=first, role=Membership.Role.OWNER
        )
        Membership.objects.create(
            organisation=organisation, user=second, role=Membership.Role.OWNER
        )
        response = self.client.post(
            reverse("organizations:owner_invitation", args=[organisation.pk]),
            {"email": "third-owner@example.test"},
        )
        self.assertEqual(response.status_code, 302)
        self.assertFalse(
            Invitation.objects.filter(
                organisation=organisation, email="third-owner@example.test"
            ).exists()
        )

    def test_company_status_and_audit_are_recorded(self):
        organisation = Organisation.objects.create(
            name="Audit Co",
            contact_email="audit@example.test",
            status=Organisation.Status.PENDING,
        )
        self.client.post(reverse(
            "organizations:organisation_status",
            args=[organisation.pk, Organisation.Status.VERIFIED],
        ))
        self.client.post(reverse(
            "organizations:organisation_status",
            args=[organisation.pk, Organisation.Status.SUSPENDED],
        ), {"reason": "Review"})
        organisation.refresh_from_db()
        self.assertEqual(organisation.status, Organisation.Status.SUSPENDED)
        self.assertEqual(
            AuditEntry.objects.filter(action="organisation.status_changed").count(), 2
        )


class IsolationTests(TestCase):
    def setUp(self):
        user_model = get_user_model()
        self.user_a = user_model.objects.create_user(
            "a@example.test", "Strong-pass-123", display_name="A"
        )
        self.user_b = user_model.objects.create_user(
            "b@example.test", "Strong-pass-123", display_name="B"
        )
        self.org_a = Organisation.objects.create(
            name="Company A", contact_email="a@example.test", status=Organisation.Status.ACTIVE
        )
        self.org_b = Organisation.objects.create(
            name="Company B", contact_email="b@example.test", status=Organisation.Status.ACTIVE
        )
        Membership.objects.create(
            organisation=self.org_a, user=self.user_a, role=Membership.Role.OWNER
        )
        Membership.objects.create(
            organisation=self.org_b, user=self.user_b, role=Membership.Role.OWNER
        )

    def test_other_company_dashboard_and_team_return_404(self):
        self.client.force_login(self.user_a)
        self.assertEqual(
            self.client.get(reverse("organizations:dashboard", args=[self.org_b.slug])).status_code,
            404,
        )
        self.assertEqual(
            self.client.get(reverse("organizations:team", args=[self.org_b.slug])).status_code,
            404,
        )

    def test_company_audit_is_unavailable_to_company_members(self):
        self.client.force_login(self.user_a)
        response = self.client.get(
            reverse("organizations:audit", args=[self.org_a.slug])
        )
        self.assertEqual(response.status_code, 403)

    def test_superuser_can_open_company_audit(self):
        superuser = get_user_model().objects.create_superuser(
            "platform@example.test", "Strong-pass-123"
        )
        self.client.force_login(superuser)
        response = self.client.get(
            reverse("organizations:audit", args=[self.org_a.slug])
        )
        self.assertEqual(response.status_code, 200)

    def test_login_is_case_insensitive_and_profile_routes_to_dashboard(self):
        response = self.client.post(reverse("accounts:login"), {
            "email": "A@EXAMPLE.TEST",
            "password": "Strong-pass-123",
            "remember_me": False,
        })
        self.assertEqual(response.status_code, 302)
        self.assertEqual(response.url, reverse("accounts:profile"))
        response = self.client.get(reverse("accounts:profile"))
        self.assertRedirects(
            response,
            reverse("organizations:dashboard", args=[self.org_a.slug]),
        )

    def test_role_permissions_are_enforced_from_one_registry(self):
        owner = Membership.objects.get(user=self.user_a)
        self.assertTrue(has_permission(owner, "manage_owners"))
        self.assertTrue(has_permission(owner, "branding"))

    def test_expired_and_revoked_invitations_fail(self):
        expired = Invitation.objects.create(
            organisation=self.org_a,
            email="expired@example.test",
            role=Membership.Role.DESK,
            token_hash="expired",
            expires_at=timezone.now() - timedelta(seconds=1),
            invited_by=self.user_a,
        )
        revoked = Invitation.objects.create(
            organisation=self.org_a,
            email="revoked@example.test",
            role=Membership.Role.DESK,
            token_hash="revoked",
            expires_at=timezone.now() + timedelta(hours=1),
            invited_by=self.user_a,
            revoked_at=timezone.now(),
        )
        self.assertFalse(expired.is_usable)
        self.assertFalse(revoked.is_usable)

    def test_last_owner_cannot_be_removed(self):
        owner_membership = Membership.objects.get(user=self.user_a)
        self.client.force_login(self.user_a)
        response = self.client.post(reverse(
            "organizations:deactivate_member",
            args=[self.org_a.slug, owner_membership.pk],
        ))
        self.assertEqual(response.status_code, 302)
        owner_membership.refresh_from_db()
        self.assertTrue(owner_membership.is_active)
