"""Common request middleware."""

from contextvars import ContextVar
from uuid import uuid4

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
    """Reserve organization scoping for future organization-owned resources."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request.organization = getattr(request, "organization", None)
        return self.get_response(request)
