# myapp/admin.py
from django.contrib import admin
from .models import Course, Testimonial, Enrollment, ContactMessage

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    # Use only fields that are almost always present.
    list_display = ("title", "slug", "price", "created_at")
    # if 'level' exists on the model, add it to list_display (avoids errors)
    try:
        if "level" in [f.name for f in Course._meta.get_fields()]:
            list_display = ("title", "slug", "level", "price", "created_at")
    except Exception:
        # fallback: keep safe list_display above
        pass

    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title", "short_desc")
    list_filter = ("created_at",)

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("name", "rating", "created_at")
    search_fields = ("name", "text")
    list_filter = ("rating",)

@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ("name", "course", "email_or_whatsapp", "created_at")
    search_fields = ("name", "email_or_whatsapp")


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "created_at")
    search_fields = ("name", "email", "phone", "message")
    list_filter = ("created_at",)
