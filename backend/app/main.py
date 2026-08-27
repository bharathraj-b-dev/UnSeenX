import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .database import db
from .routes.auth_routes import router as auth_router

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("abyss_scan")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to MongoDB
    logger.info("Initializing DeepScan Marine Intelligence Backend...")
    db.connect()
    yield
    # Shutdown
    if db.client:
        db.client.close()
        logger.info("MongoDB connection closed.")

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="FastAPI Backend for DeepScan Underwater Marine Anomaly Detection & Intelligence Platform",
    lifespan=lifespan
)

# CORS Configuration with credentials support
allowed_origins = [
    settings.FRONTEND_URL,
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]
# Remove duplicates
allowed_origins = list(set(allowed_origins))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Authentication Routes
app.include_router(auth_router)

@app.get("/api/health", tags=["Health"])
async def health_check():
    """Health check endpoint confirming API status and database readiness."""
    return {
        "status": "healthy",
        "service": settings.APP_NAME,
        "database_connected": db.is_connected,
        "database_name": settings.DATABASE_NAME
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app.main:app", host="0.0.0.0", port=8000, reload=True)
