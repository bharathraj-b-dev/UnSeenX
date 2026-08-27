from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime

class UserRegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, description="Full name of the operator")
    email: EmailStr = Field(..., description="Valid work/operator email address")
    password: str = Field(..., min_length=6, max_length=128, description="Secure password")

class UserLoginRequest(BaseModel):
    email: EmailStr = Field(..., description="Operator registered email")
    password: str = Field(..., description="Password")

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    created_at: Optional[str] = None

class AuthMeResponse(BaseModel):
    authenticated: bool
    user: Optional[UserResponse] = None

class MessageResponse(BaseModel):
    message: str
    user: Optional[UserResponse] = None
