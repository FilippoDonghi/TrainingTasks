from uuid import uuid4

from django.db import models


class User(models.Model):
    class Role(models.TextChoices):
        USER = "user", "User"
        ADMIN = "admin", "Admin"

    id = models.UUIDField(primary_key=True, default=uuid4, editable=False)
    email = models.EmailField()
    avatar = models.ImageField(upload_to="avatars/users/", blank=True)
    firebase_uid = models.CharField(max_length=128, unique=True, null=True, blank=True)
    name = models.CharField(max_length=255)
    role = models.CharField(max_length=5, choices=Role.choices, default=Role.USER)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class Client(models.Model):
    class Status(models.TextChoices):
        IN_NEGOTIATION = "in_negotiation", "In Negotiation"
        CLOSED_WON = "closed_won", "Closed - Won"
        CLOSED_LOST = "closed_lost", "Closed - Lost"

    id = models.UUIDField(primary_key=True, default=uuid4, editable=False)
    email = models.EmailField()
    avatar = models.ImageField(upload_to="avatars/clients/", blank=True)
    project_name = models.CharField(max_length=255)
    project_revenue = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(
        max_length=14,
        choices=Status.choices,
        default=Status.IN_NEGOTIATION,
    )
    invited_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="invited_clients",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.project_name
