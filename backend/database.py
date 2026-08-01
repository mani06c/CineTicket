import os
import logging
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "movie_booking")

logger = logging.getLogger("movie_booking_db")

client: AsyncIOMotorClient = None
db = None

def get_database():
    global client, db
    if db is None:
        client = AsyncIOMotorClient(MONGO_URI)
        db = client[DB_NAME]
    return db

async def close_database():
    global client
    if client:
        client.close()

def parse_json(data):
    """Helper to convert MongoDB BSON ObjectId to string in JSON output"""
    if isinstance(data, list):
        return [parse_json(item) for item in data]
    if isinstance(data, dict):
        new_dict = {}
        for k, v in data.items():
            if k == "_id":
                new_dict["id"] = str(v)
            elif hasattr(v, "__str__") and type(v).__name__ == "ObjectId":
                new_dict[k] = str(v)
            elif isinstance(v, (dict, list)):
                new_dict[k] = parse_json(v)
            else:
                new_dict[k] = v
        return new_dict
    return data
