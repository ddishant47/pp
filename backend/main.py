from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import movies_collection

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Movie API running"}

@app.get("/movies")
def get_movies():

    movies = list(
        movies_collection.find(
            {},
            {"_id": 0}
        )
    )

    return movies


@app.get("/movies/{movie_id}")
def get_movie(movie_id: int):

    movie = movies_collection.find_one(
        {"id": movie_id},
        {"_id": 0}
    )

    if not movie:
        return {"message": "Movie not found"}

    return movie