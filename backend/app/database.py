import logging
from pymongo import MongoClient, ASCENDING
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
from .config import settings

logger = logging.getLogger("abyss_scan.database")

class Database:
    client: MongoClient = None
    db = None
    users = None
    is_connected: bool = False

    def connect(self):
        try:
            self.client = MongoClient(
                settings.MONGODB_URI,
                serverSelectionTimeoutMS=3000,
                connectTimeoutMS=3000
            )
            # Verify server is reachable
            self.client.admin.command('ping')
            self.db = self.client[settings.DATABASE_NAME]
            self.users = self.db["users"]
            
            # Create unique index on normalized email
            self.users.create_index([("email", ASCENDING)], unique=True)
            self.is_connected = True
            logger.info("Successfully connected to MongoDB (%s / %s)", settings.MONGODB_URI, settings.DATABASE_NAME)
        except (ConnectionFailure, ServerSelectionTimeoutError, Exception) as e:
            logger.warning("MongoDB not reachable at %s (%s). Operating in standalone resilient mode.", settings.MONGODB_URI, str(e))
            self.is_connected = False
            self._init_in_memory_fallback()

    def _init_in_memory_fallback(self):
        """In-memory collection fallback for local dev when local MongoDB service is inactive."""
        if not hasattr(self, '_memory_users'):
            self._memory_users = {}

    def get_users_collection(self):
        if self.is_connected and self.users is not None:
            return self.users
        return None

db = Database()
