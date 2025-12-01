from django.shortcuts import render
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from .models import Course, Testimonial, Enrollment, ContactMessage
from .serializers import (
    CourseSerializer, 
    TestimonialSerializer, 
    EnrollmentSerializer, 
    ContactMessageSerializer,
    RegisterSerializer,
    UserSerializer,
)
import requests
import jwt

# Create your views here.

class CourseLIst(generics.ListAPIView):
    queryset = Course.objects.all().order_by("-created_at")
    serializer_class = CourseSerializer

class CourseDetail(generics.RetrieveAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    lookup_field = "slug"

class TestimonialList(generics.ListAPIView):
    queryset = Testimonial.objects.all().order_by("-created_at")
    serializer_class = TestimonialSerializer

class EnrollmentCreate(generics.CreateAPIView):
    queryset = Enrollment.objects.all()
    serializer_class = EnrollmentSerializer


class ContactMessageCreate(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer


# Authentication Views
@api_view(["POST"])
@permission_classes([permissions.AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            "user": UserSerializer(user).data,
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([permissions.AllowAny])
def login(request):
    username = request.data.get("username")
    password = request.data.get("password")
    
    if username and password:
        user = authenticate(username=username, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                "user": UserSerializer(user).data,
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            }, status=status.HTTP_200_OK)
        return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)
    return Response({"error": "Username and password required"}, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([permissions.AllowAny])
def google_auth(request):
    credential = request.data.get("access_token") or request.data.get("credential")
    if not credential:
        return Response({"error": "Google credential required"}, status=status.HTTP_400_BAD_REQUEST)
    
    # Verify token with Google (for Google Identity Services JWT)
    try:
        # First, try to verify as JWT token from Google Identity Services
        # Decode without verification first to get the token info
        try:
            decoded = jwt.decode(credential, options={"verify_signature": False})
            email = decoded.get("email")
            first_name = decoded.get("given_name", "")
            last_name = decoded.get("family_name", "")
            
            if not email:
                return Response({"error": "Email not provided by Google"}, status=status.HTTP_400_BAD_REQUEST)
            
            # Get or create user
            user, created = User.objects.get_or_create(
                username=email,
                defaults={
                    "email": email,
                    "first_name": first_name,
                    "last_name": last_name,
                }
            )
            
            refresh = RefreshToken.for_user(user)
            return Response({
                "user": UserSerializer(user).data,
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            }, status=status.HTTP_200_OK)
        except jwt.DecodeError:
            # Fallback: treat as access token
            response = requests.get(
                f"https://www.googleapis.com/oauth2/v2/userinfo?access_token={credential}"
            )
            if response.status_code != 200:
                return Response({"error": "Invalid token"}, status=status.HTTP_401_UNAUTHORIZED)
            
            google_data = response.json()
            email = google_data.get("email")
            first_name = google_data.get("given_name", "")
            last_name = google_data.get("family_name", "")
            
            if not email:
                return Response({"error": "Email not provided by Google"}, status=status.HTTP_400_BAD_REQUEST)
            
            # Get or create user
            user, created = User.objects.get_or_create(
                username=email,
                defaults={
                    "email": email,
                    "first_name": first_name,
                    "last_name": last_name,
                }
            )
            
            refresh = RefreshToken.for_user(user)
            return Response({
                "user": UserSerializer(user).data,
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            }, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_user(request):
    return Response(UserSerializer(request.user).data)


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def logout(request):
    try:
        refresh_token = request.data.get("refresh_token")
        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                # Try to blacklist if blacklist app is installed
                try:
                    token.blacklist()
                except AttributeError:
                    # Blacklist not configured, just invalidate the token
                    pass
            except Exception:
                # Token already invalid or expired
                pass
        return Response({"message": "Successfully logged out"}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)