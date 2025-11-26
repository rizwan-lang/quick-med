from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import SignupSerializer
from .models import CustomUser

@api_view(["POST"])
def signup(request):
    # Check if email already exists
    if CustomUser.objects.filter(email=request.data.get("email")).exists():
        return Response({"message": "Email already registered"}, status=400)

    # Check if phone already exists
    if CustomUser.objects.filter(phone=request.data.get("phone")).exists():
        return Response({"message": "Phone already registered"}, status=400)

    serializer = SignupSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Account created successfully"}, status=201)

    return Response(serializer.errors, status=400)





from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


from .models import CustomUser
from .serializers import SignupSerializer, LoginSerializer


 
@api_view(["POST"])
def login_user(request):
    data = request.data
 
    email_or_phone = data.get("email")
    password = data.get("password")
    user_type = data.get("user_type") or data.get("userType")
 
    if not email_or_phone or not password or not user_type:
        return Response({"error": "Missing fields"}, status=400)
 
    # Find user
    try:
        if "@" in str(email_or_phone):
            user = CustomUser.objects.get(email=email_or_phone)
        else:
            user = CustomUser.objects.get(phone=email_or_phone)
    except CustomUser.DoesNotExist:
        return Response({"error": "Invalid login credentials"}, status=400)
 
    # Check user type
    if user.user_type != user_type:
        return Response({"error": "User type does not match"}, status=400)
 
    # Check password
    if not user.check_password(password):
        return Response({"error": "Invalid login credentials"}, status=400)
 
    # Generate Token
    refresh = RefreshToken.for_user(user)
 
    return Response({
        "token": str(refresh.access_token),
        "refresh": str(refresh),
       
        # 🔥 IMPORTANT → match frontend keys
        "fullName": user.full_name,
        "email": user.email,
        "phone": user.phone,
        "userType": user.user_type,
    }, status=200)
 
 