
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
     
def login_user(email, password):

    user = authenticate(email=email, password=password)

    if not user:
        raise ValueError("Invalid credentials")

    if not user.is_active:
        raise ValueError("Inactive user")

    refresh = RefreshToken.for_user(user)

    return {
        "user": {
            "id": user.id,
            "email": user.email,
            "contact": user.contact,
            "address": user.address,
            "is_superuser": user.is_superuser
        },
        "access": str(refresh.access_token),
        "refresh": str(refresh),
    }
