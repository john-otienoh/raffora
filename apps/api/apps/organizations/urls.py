from django.urls import path

from .views import (
    audit,
    change_member_role,
    dashboard,
    deactivate_member,
    organisation_status,
    platform,
    resend_invitation,
    revoke_invitation,
    send_owner_invitation,
    team,
)

app_name = "organizations"

urlpatterns = [
    path("platform/", platform, name="platform"),
    path("organisations/<int:pk>/status/<str:status>/", organisation_status, name="organisation_status"),
    path("organisations/<int:pk>/owner-invite/", send_owner_invitation, name="owner_invitation"),
    path("c/<slug:slug>/", dashboard, name="dashboard"),
    path("c/<slug:slug>/team/", team, name="team"),
    path("c/<slug:slug>/team/<int:membership_id>/role/", change_member_role, name="change_member_role"),
    path("c/<slug:slug>/team/<int:membership_id>/deactivate/", deactivate_member, name="deactivate_member"),
    path("c/<slug:slug>/invitations/<int:invitation_id>/revoke/", revoke_invitation, name="revoke_invitation"),
    path("c/<slug:slug>/invitations/<int:invitation_id>/resend/", resend_invitation, name="resend_invitation"),
    path("c/<slug:slug>/audit/", audit, name="audit"),
]
