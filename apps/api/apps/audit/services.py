from .models import AuditEntry


def record(actor, action, target, changes=None, organisation=None, ip_address=None):
    return AuditEntry.objects.create(
        organisation=organisation,
        actor=actor,
        actor_email=getattr(actor, "email", "") or "",
        action=action,
        target=target,
        changes=changes or {},
        ip_address=ip_address,
    )
