from django.contrib.auth.backends import BaseBackend
from django.contrib.auth import get_user_model
User = get_user_model()

class EmailBackend(BaseBackend):
    """
    Authenticates users using email address instead of username.
    Also allows username as fallback for admin access.
    """
    
    def authenticate(self, request, username=None, password=None, **kwargs):
        if username is None or password is None:
            return None
        
        try:
            user = User.objects.get(email__iexact=username)
            
            # Verify password and check if user is active
            if user.check_password(password) and user.is_active:
                return user
        except User.DoesNotExist:
            User().set_password(password)
            return None
        
        return None

    def get_user(self, user_id):
        try:
            user = User.objects.get(pk=user_id)
            return user if user.is_active else None
        except User.DoesNotExist:
            return None