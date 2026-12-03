from rest_framework import serializers

from .models import Client, User


class ClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = (
            "id", "email", "avatar", "project_name", "project_revenue",
            "status", "invited_by", "created_at", "updated_at",
        )
        read_only_fields = ("id", "created_at", "updated_at")


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = (
            "id", "email", "avatar", "firebase_uid", "name", "role",
            "is_active", "created_at", "updated_at",
        )
        read_only_fields = ("id", "created_at", "updated_at")

    def validate_firebase_uid(self, value):
        return value or None
