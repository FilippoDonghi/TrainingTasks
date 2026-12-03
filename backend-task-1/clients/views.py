from rest_framework.permissions import AllowAny
from rest_framework.viewsets import ModelViewSet

from .models import Client, User
from .serializers import ClientSerializer, UserSerializer


class ClientViewSet(ModelViewSet):
    queryset = Client.objects.order_by("created_at", "id")
    serializer_class = ClientSerializer
    authentication_classes = []
    permission_classes = [AllowAny]


class UserViewSet(ModelViewSet):
    queryset = User.objects.order_by("created_at", "id")
    serializer_class = UserSerializer
    authentication_classes = []
    permission_classes = [AllowAny]
