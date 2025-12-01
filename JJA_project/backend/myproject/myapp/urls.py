from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns =[
    path("courses/", views.CourseLIst.as_view(), name="course-list"),
    path("courses/<slug:slug>/",views.CourseDetail.as_view(),name="course-detail"),
    path("testimonials/", views.TestimonialList.as_view(), name = "testimonial-list"),
    path("enroll/", views.EnrollmentCreate.as_view(), name="enroll-create"),
    path("contact/", views.ContactMessageCreate.as_view(), name="contact-create"),
    
    # Authentication endpoints
    path("auth/register/", views.register, name="register"),
    path("auth/login/", views.login, name="login"),
    path("auth/logout/", views.logout, name="logout"),
    path("auth/user/", views.get_user, name="get-user"),
    path("auth/google/", views.google_auth, name="google-auth"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
]