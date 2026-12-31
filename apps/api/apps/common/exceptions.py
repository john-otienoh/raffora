from rest_framework.views import exception_handler


def raffora_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is not None:
        response.data = {
            "status": response.status_code,
            "detail": response.data,
        }
    return response
