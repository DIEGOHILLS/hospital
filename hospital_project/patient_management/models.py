from django.db import models
from django.contrib.auth.models import User
import uuid

# Create your models here.

class UserInfo(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    uniqueID = models.CharField(max_length=10, unique=True, blank=True)
    date_of_birth = models.DateField()

    def save(self, *args, **kwargs):
        if not self.uniqueID:
            self.uniqueID = f"ABH-{uuid.uuid4().hex[:6].upper()}"

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user.first_name} {self.user.last_name} ({self.uniqueID})"