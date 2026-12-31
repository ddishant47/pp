export const fetchMovies = async () => {
    const response = await fetch(
        "http://localhost:8000/movies"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch movies");
    }

    return await response.json();
};

import { useEffect, useState } from "react";
import { fetchMovies } from "./services/movieService";

function Movies() {

    const [movies, setMovies] = useState([]);

    useEffect(() => {
        const loadMovies = async () => {
            try {
                const data = await fetchMovies();
                setMovies(data);
            } catch (error) {
                console.error(error);
            }
        };

        loadMovies();
    }, []);

    return (
        <div>
            {movies.map((movie) => (
                <div key={movie.movie_id}>
                    <h3>{movie.title}</h3>
                    <img src={movie.poster} alt={movie.title} />
                </div>
            ))}
        </div>
    );
}

export default Movies;