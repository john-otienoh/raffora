from django.urls import path

from .views import (
    AccountPasswordResetCompleteView,
    AccountPasswordResetConfirmView,
    AccountPasswordResetDoneView,
    AccountPasswordResetView,
    invitation_view,
    login_view,
    logout_view,
    password_change,
    profile,
)

app_name = "accounts"

urlpatterns = [
    path("login/", login_view, name="login"),
    path("logout/", logout_view, name="logout"),
    path("profile/", profile, name="profile"),
    path("password-change/", password_change, name="password_change"),
    path("password-reset/", AccountPasswordResetView.as_view(), name="password_reset"),
    path("password-reset/done/", AccountPasswordResetDoneView.as_view(), name="password_reset_done"),
    path("reset/<uidb64>/<token>/", AccountPasswordResetConfirmView.as_view(), name="password_reset_confirm"),
    path("reset/done/", AccountPasswordResetCompleteView.as_view(), name="password_reset_complete"),
    path("invite/<str:token>/", invitation_view, name="invitation"),
]
