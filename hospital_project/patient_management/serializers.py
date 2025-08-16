from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UserInfo
from django.db import transaction

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'email']

class PatientDetailSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = UserInfo
        fields = ['uniqueID', 'date_of_birth', 'user']

class PatientRegistrationSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=10)
    last_name = serializers.CharField(max_length=100)
    email = serializers.EmailField()
    date_of_birth = serializers.DateField()

    def validate_email(self, value):
        """
        Check if the email is already registered
        """

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("A patient with this email already exists.")
        
        return value
    
    def create(self, validated_data):
        with transaction.atomic():
            user = User.objects.create(
                username=validated_data['email'],
                first_name=validated_data['first_name'],
                last_name=validated_data['last_name'],
                email=validated_data['email']
            )

            user.set_unusable_password()
            user.save()

            userInfo = UserInfo.objects.create(
                user=user,
                date_of_birth=validated_data['date_of_birth']
            )

        return userInfo