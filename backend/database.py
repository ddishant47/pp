print("Python file is running...")
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure

MONGO_URI = "mongodb+srv://dishantsingh47_db_user:vl0KXbrIDGNnjo1c@cluster0.jdu9iku.mongodb.net/"

client = MongoClient(MONGO_URI)

db = client["Movies"]

movies_collection = db["M"]

try:
    client.admin.command("ping")
    print("MongoDB connected successfully!")
except ConnectionFailure as e:
    print("MongoDB connection failed:", e)
