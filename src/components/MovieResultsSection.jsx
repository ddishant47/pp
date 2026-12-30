import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Film,
  RefreshCw,
  SearchX,
  Sparkles,
} from 'lucide-react';
import MovieCard from './MovieCard';

function MovieCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F1428]/70">
      <div className="skeleton-shimmer h-64 w-full" />
      <div className="space-y-3 p-5">
        <div className="skeleton-shimmer h-5 w-3/4 rounded-md" />
        <div className="flex gap-3">
          <div className="skeleton-shimmer h-3.5 w-14 rounded-md" />
          <div className="skeleton-shimmer h-3.5 w-16 rounded-md" />
        </div>
        <div className="space-y-2 pt-1">
          <div className="skeleton-shimmer h-3 w-full rounded-md" />
          <div className="skeleton-shimmer h-3 w-5/6 rounded-md" />
          <div className="skeleton-shimmer h-3 w-2/3 rounded-md" />
        </div>
        <div className="pt-2">
          <div className="skeleton-shimmer h-9 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function MovieResultsSection({
  hasSearched,
  isLoading,
  error,
  movies,
  onSelectMovie,
  onRetry,
  onReset,
}) {
  if (!hasSearched && !isLoading) {
    return null;
  }

  return (
    <section id="results" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      {/* Section Heading */}
      <div className="mb-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-12 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-200">
            <Sparkles className="h-3 w-3 text-pink-400" />
            AI-Generated Recommendations
          </div>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Movies Picked For You
          </h2>
        </div>

        {!isLoading && !error && movies.length > 0 && (
          <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300">
            Showing {movies.length} {movies.length === 1 ? 'match' : 'matches'}
          </span>
        )}
      </div>

      {/* Loading State + Skeleton Grid */}
      {isLoading && (
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 flex items-center justify-center gap-3 rounded-2xl border border-violet-500/30 bg-violet-500/10 px-5 py-4 text-sm text-violet-200"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="h-5 w-5 text-pink-400" />
            </motion.div>
            <span className="font-medium">
              CineMatch AI is analyzing cinematic patterns and curating your matches...
            </span>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <MovieCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!isLoading && error && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-xl rounded-3xl border border-rose-500/35 bg-rose-500/10 p-8 text-center backdrop-blur-md"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-400/40 bg-rose-500/20 text-rose-300">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <h3 className="font-display text-xl font-bold text-white">
            Recommendation Engine Error
          </h3>
          <p className="mt-2 text-sm text-rose-200/80">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </motion.div>
      )}

      {/* Empty State */}
      {!isLoading && !error && movies.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#0F1428]/80 p-10 text-center backdrop-blur-md"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
            <SearchX className="h-7 w-7" />
          </div>
          <h3 className="font-display text-xl font-bold text-white">
            No Matching Movies Found
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            We couldn&apos;t find any movies matching your exact criteria. Try broadening your
            filters or describing a different mood to CineMatch AI.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-5 py-2.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/25"
          >
            <Film className="h-4 w-4" />
            Reset Search
          </button>
        </motion.div>
      )}

      {/* Results Grid */}
      {!isLoading && !error && movies.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {movies.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              index={index}
              onSelectMovie={onSelectMovie}
            />
          ))}
        </div>
      )}
    </section>
  );
}
