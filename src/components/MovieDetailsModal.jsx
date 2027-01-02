
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  Globe,
  Sparkles,
  Star,
  User,
  X,
  DollarSign,
  TrendingUp,
} from 'lucide-react';

export default function MovieDetailsModal({ movie, onClose }) {
  useEffect(() => {
    if (!movie) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movie, onClose]);

  if (!movie) return null;

  const rating = Number(movie.vote_average ?? movie.rating ?? 0);

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : movie.year ?? 'N/A';

  const language =
    movie.original_language?.toUpperCase() ??
    movie.language ??
    'N/A';

  const description =
    movie.overview ?? movie.description ?? 'No description available.';

  const genres = (movie.genres ?? []).map((genre) =>
    typeof genre === 'string' ? genre : genre.name
  );

  const genreList = genres.length
    ? genres
    : [movie.genre, ...(movie.secondaryGenres ?? [])].filter(Boolean);

  const runtime = movie.runtime
    ? `${movie.runtime} minutes`
    : null;

  const poster = movie.poster ?? movie.poster_path ?? '';

  const formatMoney = (amount) => {
    if (!amount) return 'Not available';

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(Number(amount));
  };

  return (
    <AnimatePresence>
      {movie && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-movie-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-violet-400/30 bg-[#0D1224] shadow-[0_0_60px_rgba(139,92,246,0.35)]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close movie details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080B16]/80 text-slate-300 backdrop-blur-md transition hover:border-white/30 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="relative h-56 w-full overflow-hidden bg-[#0A0F20] sm:h-64">
              {poster ? (
                <img
                  src={poster}
                  alt={`${movie.title} poster`}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-slate-500">
                  Movie poster unavailable
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1224] via-[#0D1224]/50 to-transparent" />

              <div className="absolute right-6 bottom-4 left-6">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  {genreList.map((genre) => (
                    <span
                      key={genre}
                      className="rounded-full border border-violet-400/40 bg-violet-600/30 px-3 py-0.5 text-xs font-semibold text-violet-200"
                    >
                      {genre}
                    </span>
                  ))}
                </div>

                <h2
                  id="modal-movie-title"
                  className="font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {movie.title ?? movie.original_title ?? 'Untitled'}
                </h2>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {rating.toFixed(1)} TMDB
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-blue-400" />
                  {year}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-pink-400" />
                  {language}
                </span>

                {runtime && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-violet-400" />
                    {runtime}
                  </span>
                )}
              </div>

              {movie.director && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <User className="h-3.5 w-3.5" />
                  Directed by{' '}
                  <strong className="text-slate-200">
                    {movie.director}
                  </strong>
                </div>
              )}

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {description}
              </p>

              {movie.tagline && (
                <p className="text-sm italic text-violet-300">
                  "{movie.tagline}"
                </p>
              )}

              {/* Financial Information */}
              {(movie.budget || movie.revenue) && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {movie.budget > 0 && (
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                        <DollarSign className="h-4 w-4 text-blue-400" />
                        Budget
                      </div>
                      <p className="font-semibold text-white">
                        {formatMoney(movie.budget)}
                      </p>
                    </div>
                  )}

                  {movie.revenue > 0 && (
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                        <TrendingUp className="h-4 w-4 text-emerald-400" />
                        Revenue
                      </div>
                      <p className="font-semibold text-white">
                        {formatMoney(movie.revenue)}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {movie.aiReason && (
                <div className="rounded-2xl border border-violet-400/25 bg-gradient-to-r from-violet-500/10 via-blue-500/10 to-pink-500/10 p-4">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet-300">
                    <Sparkles className="h-3.5 w-3.5 text-pink-400" />
                    Why CineMatch AI Picked This
                  </div>
                  <p className="text-sm text-slate-200">
                    {movie.aiReason}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
