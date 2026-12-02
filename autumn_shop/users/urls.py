from django.urls import path
from .views import *

urlpatterns=[
    path('register/', RegisterView.as_view(), name='register-page'),
    path('otp/', OtpView.as_view(), name='otp-page'),
    path('login/', LoginView.as_view(), name='login-page'),
    path('captcha-image/', CaptchaImageView.as_view(), name='captcha-image'),
    path("forgot-password/", forgotpasswordview.as_view(), name="forgot-password-page"),
    path("forgot-password/verify/<str:token>/", forgotverifyview.as_view(), name="forgot-verify-page"),
    path("forgot-password/reset/<str:token>/", forgotresetview.as_view(), name="forgot-reset-page"),
    path("forgot-password/resend/<str:token>/", forgotresendview.as_view(), name="forgot-resend-page"),
]
