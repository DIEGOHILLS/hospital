from django.shortcuts import render
from .models import UserInfo
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import PatientRegistrationSerializer, PatientDetailSerializer

# Views

# '/commoninfo/add'
class AddUserInfoView(APIView):
    """
    Handles POST requests to register a new patient
    """

    def post(self, request, *args, **kwargs):
        serializer = PatientRegistrationSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response(
                {"message": "Successfully Added!"},
                status=status.HTTP_201_CREATED
            )
        
        #If not
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
        
# '/commoninfo/fetch'
class FetchUserInfoView(APIView):
    """
    Handles GET requests to fetch patient data by uniqueID.
    """

    def get(self, request, *args, **kwargs):
        uid = request.query_params.get('uid', None)

        if not uid:
            return Response(
                {"error": "Unique ID (uid) parameter is required."},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            patient_info = UserInfo.objects.select_related('user').get(uniqueID__iexact=uid)
            serializer = PatientDetailSerializer(patient_info)
            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )
        
        except UserInfo.DoesNotExist:
            return Response(
                {"error": "Patient Not Found."},
                status=status.HTTP_400_BAD_REQUEST
            )