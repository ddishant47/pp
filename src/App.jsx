import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DiscoverySection from './components/DiscoverySection';
import MovieResultsSection from './components/MovieResultsSection';
import MovieDetailsModal from './components/MovieDetailsModal';
import AboutFooter from './components/AboutFooter';
import { fetchMovieRecommendations } from './services/movieRecommendationApi';

const INITIAL_FILTERS = {
  rating: '',
  genre: 'Any Genre',
  language: 'Any Language',
  year: '',
};

export default function App() {
  // Mutually exclusive search mode: 'filters' | 'ai'
  const [activeMode, setActiveMode] = useState('filters');

  // Option A: Filter state
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Option B: AI natural language description state
  const [aiDescription, setAiDescription] = useState('');

  // Recommendation results & async UI states
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [lastPayload, setLastPayload] = useState(null);

  // Selected movie for details modal
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleModeChange = (mode) => {
    if (isLoading) return;
    setActiveMode(mode);
    setValidationError('');
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    if (validationError) setValidationError('');
  };

  const handleAiDescriptionChange = (value) => {
    setAiDescription(value);
    if (validationError) setValidationError('');
  };

  const scrollToResults = () => {
    requestAnimationFrame(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const executeRecommendationRequest = async (payload) => {
    setIsLoading(true);
    setError('');
    setHasSearched(true);
    setLastPayload(payload);
    scrollToResults();

    try {
      const response = await fetchMovieRecommendations(payload);
      setMovies(response.movies);
    } catch (err) {
      setMovies([]);
      setError(err?.message || 'Unable to fetch movie recommendations right now.');
    } finally {
      setIsLoading(false);
    }
  };

  // Separate handler for Option A: Filter-based search
  const handleFilterSearch = async () => {
    if (activeMode !== 'filters') return;

    const hasAtLeastOneFilter =
      Boolean(filters.rating) ||
      filters.genre !== 'Any Genre' ||
      filters.language !== 'Any Language' ||
      Boolean(filters.year);

    if (!hasAtLeastOneFilter) {
      setValidationError(
        'Please select at least one filter (IMDb Rating, Genre, Language, or Release Year) before searching.'
      );
      return;
    }

    const payload = {
      type: 'filters',
      filters: {
        ...(filters.rating ? { rating: Number(filters.rating) } : {}),
        ...(filters.genre !== 'Any Genre' ? { genre: filters.genre } : {}),
        ...(filters.language !== 'Any Language' ? { language: filters.language } : {}),
        ...(filters.year ? { year: filters.year } : {}),
      },
    };

    await executeRecommendationRequest(payload);
  };

  // Separate handler for Option B: AI description-based search
  const handleAiSearch = async () => {
    if (activeMode !== 'ai') return;

    const trimmed = aiDescription.trim();
    if (trimmed.length < 5) {
      setValidationError(
        'Please enter a short description of the movie you want (at least 5 characters).'
      );
      return;
    }

    const payload = {
      type: 'description',
      description: trimmed,
    };

    await executeRecommendationRequest(payload);
  };

  const handleRetry = () => {
    if (!lastPayload) return;
    executeRecommendationRequest(lastPayload);
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setAiDescription('');
    setMovies([]);
    setError('');
    setValidationError('');
    setHasSearched(false);
  };

  return (
    <div className="cinema-grid-bg min-h-screen bg-[#080B16] text-slate-100">
      <Navbar />

      <main>
        <HeroSection />

        <DiscoverySection
          activeMode={activeMode}
          onModeChange={handleModeChange}
          filters={filters}
          onFilterChange={handleFilterChange}
          aiDescription={aiDescription}
          onAiDescriptionChange={handleAiDescriptionChange}
          onFilterSubmit={handleFilterSearch}
          onAiSubmit={handleAiSearch}
          isLoading={isLoading}
          validationError={validationError}
        />

        <MovieResultsSection
          hasSearched={hasSearched}
          isLoading={isLoading}
          error={error}
          movies={movies}
          onSelectMovie={setSelectedMovie}
          onRetry={handleRetry}
          onReset={handleReset}
        />
      </main>

      <AboutFooter />

      <MovieDetailsModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
    </div>
  );
}
