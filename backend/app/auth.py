from fastapi import Request, HTTPException, status, Depends
from bson import ObjectId
from .config import settings
from .security import decode_access_token
from .database import db

def get_token_from_request(request: Request) -> str | None:
    """Extract JWT token from either HTTP-only cookie or Authorization Bearer header."""
    # 1. Check HTTP-only cookie
    token = request.cookies.get(settings.COOKIE_NAME)
    if token:
        return token
    
    # 2. Check Authorization header
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        return auth_header.split(" ")[1]
    
    return None

async def get_current_user(request: Request) -> dict:
    """FastAPI dependency to authenticate and retrieve current user from MongoDB."""
    token = get_token_from_request(request)
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please sign in."
        )
    
    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session has expired or is invalid. Please sign in again."
        )
    
    user_id = payload["sub"]
    users_coll = db.get_users_collection()
    
    if users_coll is not None:
        try:
            # Query MongoDB by ObjectId or string ID
            user = None
            if ObjectId.is_valid(user_id):
                user = users_coll.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = users_coll.find_one({"_id": user_id})
            if not user and "email" in payload:
                user = users_coll.find_one({"email": payload["email"].lower().strip()})
        except Exception:
            user = None
    else:
        # Fallback memory store lookup
        user = getattr(db, "_memory_users", {}).get(user_id)
        if not user and "email" in payload:
            for u in getattr(db, "_memory_users", {}).values():
                if u.get("email") == payload["email"].lower().strip():
                    user = u
                    break
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account no longer exists."
        )
    
    return {
        "id": str(user.get("_id", user.get("id"))),
        "name": user.get("name"),
        "email": user.get("email"),
        "created_at": str(user.get("created_at", ""))
    }
