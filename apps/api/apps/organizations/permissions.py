from .models import Membership


PERMISSIONS = {
    Membership.Role.OWNER: {
        "branding", "company_settings", "manage_team", "manage_owners",
        "configure_raffles", "desk_selection", "run_draws", "verify_winners",
        "view_audit",
    },
    Membership.Role.ADMIN: {
        "branding", "company_settings", "manage_team", "configure_raffles",
        "desk_selection", "run_draws", "verify_winners", "view_audit",
    },
    Membership.Role.DESK: {"desk_selection"},
    Membership.Role.OPERATOR: {"run_draws"},
    Membership.Role.VERIFIER: {"verify_winners", "view_audit"},
}


def has_permission(membership, permission):
    return bool(membership and membership.is_active and permission in PERMISSIONS.get(
        membership.role, set()
    ))
