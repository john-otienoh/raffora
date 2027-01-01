from django.db import transaction
from django.utils import timezone

from apps.audit.services import record

from .models import Organisation


@transaction.atomic
def change_status(organisation, target, actor, ip_address=None, reason=""):
    allowed = {
        Organisation.Status.PENDING: {
            Organisation.Status.VERIFIED,
            Organisation.Status.REJECTED,
        },
        Organisation.Status.VERIFIED: {
            Organisation.Status.REJECTED,
            Organisation.Status.SUSPENDED,
        },
        Organisation.Status.REJECTED: {Organisation.Status.PENDING},
        Organisation.Status.ACTIVE: {Organisation.Status.SUSPENDED},
        Organisation.Status.SUSPENDED: {Organisation.Status.ACTIVE},
    }
    if target not in allowed.get(organisation.status, set()):
        raise ValueError(f"Cannot change company from {organisation.status} to {target}.")

    old_status = organisation.status
    organisation.status = target
    if target == Organisation.Status.VERIFIED:
        organisation.verified_by = actor
        organisation.verified_at = timezone.now()
        organisation.rejection_reason = ""
    elif target == Organisation.Status.REJECTED:
        organisation.rejection_reason = reason
    elif target == Organisation.Status.SUSPENDED:
        organisation.suspension_reason = reason
    elif target == Organisation.Status.ACTIVE:
        organisation.suspension_reason = ""
    organisation.save()

    record(
        actor=actor,
        action="organisation.status_changed",
        target=f"organisation:{organisation.pk}",
        changes={"status": {"from": old_status, "to": target}, "reason": reason},
        ip_address=ip_address,
    )
    return organisation
