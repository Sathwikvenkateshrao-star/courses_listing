from django.db import models

# Create your models here.

class Course(models.Model):
    TITLE_LEVELS = (("Beginner","Beginner"),("Intermediate","Intermediate"),("Advanced","Advanced"))
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220,unique=True)
    short_desc = models.CharField(max_length=255)
    long_desc = models.TextField(blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2, default=0.00)
    levels = models.CharField(max_length=20, choices=TITLE_LEVELS, default="Beginner")
    cover_image = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    
class Testimonial(models.Model):
    name = models.CharField(max_length=120)
    text = models.TextField()
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=5.0)
    avatar_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.rating})"
    
class Enrollment(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="enrollments")
    name = models.CharField(max_length=150)
    email_or_whatsapp = models.CharField(max_length=150)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} -> {self.course.title}"


class ContactMessage(models.Model):
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.name} ({self.email})"