import os
from pydantic_settings import BaseSettings
from dotenv import load_dotenv

# Load .env file if present
load_dotenv()

class Settings(BaseSettings):
    APP_NAME: str = "DeepScan Marine Intelligence Platform"
    APP_VERSION: str = "1.0.0"
    
    # MongoDB Configuration
    MONGODB_URI: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    DATABASE_NAME: str = os.getenv("DATABASE_NAME", "abyss_scan")
    
    # JWT Security Configuration
    JWT_SECRET: str = os.getenv("JWT_SECRET", "deepscan_abyss_secret_key_change_in_production_2026")
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_MINUTES: int = int(os.getenv("JWT_EXPIRE_MINUTES", "1440")) # 24 Hours
    COOKIE_NAME: str = "abyss_session_token"
    
    # CORS Configuration
    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:3000")

    class Config:
        case_sensitive = True

settings = Settings()
