import { MOCK_MOVIES } from '../data/mockMovies';

/**
 * Base URL for future Python AI backend (e.g. FastAPI / Flask).
 * Set VITE_API_BASE_URL in .env when connecting the real backend.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

/**
 * Helper to check whether a movie release year matches the selected year range.
 */
function matchesYearRange(movieYear, rangeValue) {
  if (!rangeValue) return true;
  switch (rangeValue) {
    case '2020-2026':
      return movieYear >= 2020 && movieYear <= 2026;
    case '2010-2019':
      return movieYear >= 2010 && movieYear <= 2019;
    case '2000-2009':
      return movieYear >= 2000 && movieYear <= 2009;
    case '1990-1999':
      return movieYear >= 1990 && movieYear <= 1999;
    case 'before-1990':
      return movieYear < 1990;
    default:
      return true;
  }
}

/**
 * Local mock implementation of filter-based recommendations.
 * Mirrors the exact contract expected from the Python backend.
 */
function mockFilterSearch(filters) {
  return MOCK_MOVIES.filter((movie) => {
    if (filters.rating && movie.rating < Number(filters.rating)) {
      return false;
    }
    if (
      filters.genre &&
      filters.genre !== 'Any Genre' &&
      movie.genre !== filters.genre &&
      !movie.secondaryGenres?.includes(filters.genre)
    ) {
      return false;
    }
    if (
      filters.language &&
      filters.language !== 'Any Language' &&
      movie.language !== filters.language
    ) {
      return false;
    }
    if (filters.year && !matchesYearRange(movie.year, filters.year)) {
      return false;
    }
    return true;
  }).sort((a, b) => b.rating - a.rating);
}

/**
 * Local mock implementation of AI natural-language description recommendations.
 * Scores movies based on keyword, genre, and synopsis overlap.
 */
function mockAiDescriptionSearch(description) {
  const normalized = description.toLowerCase();
  const tokens = normalized
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2);

  if (normalized.includes('simulate-error')) {
    throw new Error('AI recommendation service is temporarily unavailable. Please try again.');
  }

  const scored = MOCK_MOVIES.map((movie) => {
    let score = 0;
    const haystack = [
      movie.title,
      movie.genre,
      ...(movie.secondaryGenres || []),
      movie.language,
      movie.description,
      movie.aiReason,
      ...(movie.keywords || []),
    ]
      .join(' ')
      .toLowerCase();

    for (const token of tokens) {
      if (haystack.includes(token)) {
        score += 2;
      }
    }

    // Boost exact multi-word phrase matches from common prompts
    const phrases = [
      'time travel',
      'alternate realities',
      'parallel universes',
      'heartbreaking ending',
      'psychological thriller',
      'unexpected twists',
      'in space',
      'mind-bending',
    ];
    for (const phrase of phrases) {
      if (normalized.includes(phrase) && haystack.includes(phrase)) {
        score += 5;
      }
    }

    return { movie, score };
  });

  const matched = scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.movie.rating - a.movie.rating)
    .map((item) => item.movie);

  // If query is broad/abstract and no direct keyword matched, return top curated picks
  if (matched.length === 0 && tokens.length > 0 && !normalized.includes('no-results')) {
    return MOCK_MOVIES.slice(0, 6);
  }

  return matched.slice(0, 8);
}

/**
 * Unified recommendation request function.
 *
 * Supported request payloads:
 * 1. Filter-based search:
 *    {
 *      type: "filters",
 *      filters: { rating: 8, genre: "Sci-Fi", language: "English", year: "2010-2019" }
 *    }
 * 2. AI description-based search:
 *    {
 *      type: "description",
 *      description: "A mind-bending science fiction movie about time travel"
 *    }
 *
 * @param {Object} payload
 * @returns {Promise<{ movies: Array, payload: Object, source: string }>}
 */
export async function fetchMovieRecommendations(payload) {
  // When a Python backend URL is configured, forward the exact JSON payload
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/recommendations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Recommendation API returned status ${response.status}`);
    }

    const data = await response.json();
    return {
      movies: data.movies || data.recommendations || [],
      payload,
      source: 'backend',
    };
  }

  // Simulated async API latency for smooth loading & skeleton UX
  await new Promise((resolve) => setTimeout(resolve, 1150));

  let movies = [];
  if (payload.type === 'filters') {
    movies = mockFilterSearch(payload.filters);
  } else if (payload.type === 'description') {
    movies = mockAiDescriptionSearch(payload.description);
  } else {
    throw new Error('Unsupported recommendation request type.');
  }

  return {
    movies,
    payload,
    source: 'mock-ai',
  };
}
