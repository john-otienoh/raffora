"""
Test-specific Django settings.
"""

from .base import *

DEBUG = True

SECRET_KEY = 'test-secret-key-not-for-production'

ALLOWED_HOSTS = ['*']


# Database
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': ':memory:',
    }
}


# Speed up password hashing in tests
PASSWORD_HASHERS = [
    'django.contrib.auth.hashers.MD5PasswordHasher',
]


# Email
EMAIL_BACKEND = 'django.core.mail.backends.locmem.EmailBackend'

MAILERS = {
    'default': {
        'BACKEND': EMAIL_BACKEND,
    },
}


# Celery
CELERY_TASK_ALWAYS_EAGER = True
CELERY_TASK_STORE_EAGER_RESULT = True