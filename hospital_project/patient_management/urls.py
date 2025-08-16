from django.urls import path
from .views import AddUserInfoView, FetchUserInfoView

# patient_management

urlpatterns = [
    path('add/', AddUserInfoView.as_view(), name='add-user-info'),
    path('fetch/', FetchUserInfoView.as_view(), name='fetch-user-info'),
]