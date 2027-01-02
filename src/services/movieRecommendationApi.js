const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

function getMovieYear(movie) {
  if (!movie.release_date) return 0;
  return new Date(movie.release_date).getFullYear();
}


function normalizeLanguage(language) {
  const languageMap = {
    English: 'en',
    Hindi: 'hi',
    French: 'fr',
    Spanish: 'es',
    Japanese: 'ja',
    Korean: 'ko',
    German: 'de',
    Chinese: 'zh',
    Italian: 'it',
    Russian: 'ru',
    Portuguese: 'pt',
  };

  if (!language) return '';

  return languageMap[language] || language.toLowerCase();
}

function matchesYearRange(movie, range) {
  const year = getMovieYear(movie);
  if (!range) return true;

  switch (range) {
    case '2020-2026':
      return year >= 2020 && year <= 2026;
    case '2010-2019':
      return year >= 2010 && year <= 2019;
    case '2000-2009':
      return year >= 2000 && year <= 2009;
    case '1990-1999':
      return year >= 1990 && year <= 1999;
    case 'before-1990':
      return year > 0 && year < 1990;
    default:
      return true;
  }
}

export async function fetchMovieRecommendations(payload) {
  const response = await fetch(`${API_BASE_URL}/movies`);

  if (!response.ok) {
    throw new Error(`Backend error: ${response.status}`);
  }

  const allMovies = await response.json();

  let movies = [];

  if (payload.type === 'filters') {
    const filters = payload.filters;

    movies = allMovies.filter((movie) => {
      const genres = (movie.genres || []).map((genre) =>
        typeof genre === 'string' ? genre : genre.name
      );

      const genreMatches =
        !filters.genre ||
        filters.genre === 'Any Genre' ||
        genres.some((genre) =>
          genre?.toLowerCase().includes(filters.genre.toLowerCase())
        );

     const selectedLanguage = normalizeLanguage(filters.language);

const languageMatches =
  !selectedLanguage ||
  filters.language === 'Any Language' ||
  movie.original_language?.toLowerCase() === selectedLanguage;

      return (
        (!filters.rating ||
          Number(movie.vote_average) >= Number(filters.rating)) &&
        genreMatches &&
        languageMatches &&
        matchesYearRange(movie, filters.year)
      );
    });

    movies.sort(
      (a, b) => Number(b.vote_average) - Number(a.vote_average)
    );
  } else if (payload.type === 'description') {
    const words = payload.description
      .toLowerCase()
      .split(/\s+/)
      .filter((word) => word.length > 2);

    movies = allMovies
      .map((movie) => {
        const searchableText = [
          movie.title,
          movie.original_title,
          movie.overview,
          movie.tagline,
          ...(movie.genres || []),
          ...(movie.keywords || []),
        ]
          .flat()
          .map((item) =>
            typeof item === 'object' ? item.name || '' : item
          )
          .join(' ')
          .toLowerCase();

        const score = words.reduce(
          (total, word) =>
            total + (searchableText.includes(word) ? 1 : 0),
          0
        );

        return { movie, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((item) => item.movie);
  } else {
    throw new Error('Unsupported recommendation request type.');
  }

  return {
    movies,
    payload,
    source: 'backend',
  };
}
