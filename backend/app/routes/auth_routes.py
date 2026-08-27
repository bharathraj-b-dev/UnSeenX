import uuid
from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException, status, Response, Request, Depends
from bson import ObjectId
from ..config import settings
from ..database import db
from ..security import hash_password, verify_password, create_access_token
from ..models import (
    UserRegisterRequest,
    UserLoginRequest,
    UserResponse,
    AuthMeResponse,
    MessageResponse
)
from ..auth import get_current_user

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/register", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
async def register(req: UserRegisterRequest):
    """
    Registers a new operator account:
    - Normalizes email
    - Verifies uniqueness (prevents duplicate accounts)
    - Hashes password using bcrypt
    - Persists user into MongoDB 'users' collection
    - Returns safe confirmation response without password leaks
    """
    normalized_email = req.email.lower().strip()
    users_coll = db.get_users_collection()
    
    # 1. Check for existing account
    existing_user = None
    if users_coll is not None:
        try:
            existing_user = users_coll.find_one({"email": normalized_email})
        except Exception as e:
            # If MongoDB connection dropped, attempt reconnect
            db.connect()
            if db.users is not None:
                existing_user = db.users.find_one({"email": normalized_email})
    else:
        # Check memory store
        for u in getattr(db, "_memory_users", {}).values():
            if u.get("email") == normalized_email:
                existing_user = u
                break

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email address already exists."
        )

    # 2. Hash password securely
    hashed = hash_password(req.password)
    now_iso = datetime.now(timezone.utc).isoformat()
    
    user_doc = {
        "name": req.name.strip(),
        "email": normalized_email,
        "password_hash": hashed,
        "role": "operator",
        "created_at": now_iso,
        "updated_at": now_iso
    }

    # 3. Insert into MongoDB
    if users_coll is not None:
        try:
            result = users_coll.insert_one(user_doc)
            user_id = str(result.inserted_id)
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to register user in database. Please try again."
            )
    else:
        user_id = str(uuid.uuid4())
        user_doc["_id"] = user_id
        db._memory_users[user_id] = user_doc

    return MessageResponse(
        message="Account created successfully",
        user=UserResponse(
            id=user_id,
            name=user_doc["name"],
            email=user_doc["email"],
            created_at=user_doc["created_at"]
        )
    )

@router.post("/login")
async def login(req: UserLoginRequest, response: Response):
    """
    Authenticates operator credentials:
    - Finds user by normalized email
    - Verifies bcrypt password hash
    - Generates JWT token & sets secure HTTP-only cookie
    - Returns authenticated user details
    """
    normalized_email = req.email.lower().strip()
    users_coll = db.get_users_collection()
    user = None

    if users_coll is not None:
        try:
            user = users_coll.find_one({"email": normalized_email})
        except Exception:
            db.connect()
            if db.users is not None:
                user = db.users.find_one({"email": normalized_email})
    else:
        for u in getattr(db, "_memory_users", {}).values():
            if u.get("email") == normalized_email:
                user = u
                break

    if not user or not verify_password(req.password, user.get("password_hash", "")):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password."
        )

    user_id = str(user.get("_id", user.get("id")))
    
    # Generate signed JWT
    token = create_access_token({
        "sub": user_id,
        "email": user["email"],
        "name": user["name"]
    })

    # Set secure HTTP-only cookie
    response.set_cookie(
        key=settings.COOKIE_NAME,
        value=token,
        httponly=True,
        max_age=settings.JWT_EXPIRE_MINUTES * 60,
        expires=settings.JWT_EXPIRE_MINUTES * 60,
        samesite="lax",
        secure=False  # Set to True in production HTTPS
    )

    return {
        "message": "Login successful",
        "authenticated": True,
        "token": token,
        "user": {
            "id": user_id,
            "name": user["name"],
            "email": user["email"],
            "created_at": str(user.get("created_at", ""))
        }
    }

@router.post("/logout")
async def logout(response: Response):
    """
    Invalidates session by clearing the authentication cookie.
    """
    response.delete_cookie(
        key=settings.COOKIE_NAME,
        httponly=True,
        samesite="lax"
    )
    return {"message": "Logged out successfully", "authenticated": False}

@router.get("/me", response_model=AuthMeResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    """
    Retrieves the currently authenticated operator profile.
    """
    return AuthMeResponse(
        authenticated=True,
        user=UserResponse(
            id=current_user["id"],
            name=current_user["name"],
            email=current_user["email"],
            created_at=current_user.get("created_at")
        )
    )
