import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("mongodb+srv://dishantsingh47_db_user:vl0KXbrIDGNnjo1c@cluster0.jdu9iku.mongodb.net/")

client = MongoClient(MONGO_URI)

db = client["Movies"]

movies_collection = db["M"]