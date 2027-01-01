"""Common request middleware."""

from contextvars import ContextVar
from uuid import uuid4
import re

from django.http import Http404

request_id_var = ContextVar("request_id", default=None)


class RequestIDMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request_id = request.headers.get("X-Request-ID") or str(uuid4())
        request.request_id = request_id
        token = request_id_var.set(request_id)
        try:
            response = self.get_response(request)
        finally:
            request_id_var.reset(token)
        response["X-Request-ID"] = request_id
        return response


class OrganizationContextMiddleware:
    """Resolve and authorize company URLs without exposing cross-company data."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        match = re.match(r"^/c/(?P<slug>[-a-zA-Z0-9]+)/", request.path_info)
        request.organization = None
        if match:
            from apps.organizations.models import Organisation

            organisation = Organisation.objects.filter(slug=match.group("slug")).first()
            if organisation is None:
                raise Http404
            if not request.user.is_authenticated:
                raise Http404
            membership = organisation.memberships.filter(
                user=request.user, is_active=True
            ).first()
            if not request.user.is_superuser and (
                membership is None or organisation.status != Organisation.Status.ACTIVE
            ):
                raise Http404
            request.organization = organisation
            request.membership = membership
        return self.get_response(request)
