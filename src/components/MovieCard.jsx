
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Eye, Film, Globe, Star } from 'lucide-react';

export default function MovieCard({ movie, index, onSelectMovie }) {
  const [imgError, setImgError] = useState(false);

  // Support both old mock data and MongoDB data
  const rating = Number(movie.vote_average ?? movie.rating ?? 0);

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : movie.year ?? 'N/A';

  const language = movie.original_language
    ? movie.original_language.toUpperCase()
    : movie.language ?? 'N/A';

  const description = movie.overview ?? movie.description ?? '';

  const genres = (movie.genres ?? []).map((genre) =>
    typeof genre === 'string' ? genre : genre.name
  );

  const genre =
    genres.length > 0
      ? genres.slice(0, 2).join(', ')
      : movie.genre ?? 'Movie';

  const poster = movie.poster ?? movie.poster_path ?? '';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F1428]/85 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400/50 hover:shadow-[0_0_32px_rgba(139,92,246,0.32)]"
    >
      {/* Poster Container */}
      <div className="relative h-64 w-full overflow-hidden bg-[#0A0F20]">
        {!imgError && poster ? (
          <img
            src={poster}
            alt={`${movie.title} poster`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950/70 via-[#0F1428] to-blue-950/70 text-slate-400">
            <Film className="mb-2 h-10 w-10 text-violet-400/70" />
            <span className="px-4 text-center text-xs font-medium text-slate-300">
              {movie.title}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1428] via-[#0F1428]/25 to-transparent transition-opacity duration-300 group-hover:via-[#0F1428]/40" />

        {/* Rating */}
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-[#080B16]/85 px-2.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{rating.toFixed(1)}</span>
        </div>

        {/* Genre */}
        <div className="absolute top-3 left-3 max-w-[75%] truncate rounded-full border border-violet-400/35 bg-violet-600/25 px-2.5 py-1 text-[11px] font-semibold text-violet-200 backdrop-blur-md">
          {genre}
        </div>
      </div>

      {/* Movie Info */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-lg font-bold text-white transition-colors duration-200 group-hover:text-violet-200">
            {movie.title ?? movie.original_title ?? 'Untitled'}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400 transition-colors duration-200 group-hover:text-slate-300">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-blue-400" />
              {year}
            </span>

            <span className="inline-flex items-center gap-1">
              <Globe className="h-3.5 w-3.5 text-pink-400" />
              {language}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400 transition-colors duration-200 group-hover:text-slate-200">
            {description || 'No description available.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectMovie(movie)}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-all duration-300 group-hover:border-violet-400/50 group-hover:bg-gradient-to-r group-hover:from-violet-600/80 group-hover:to-pink-600/80 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
        >
          <Eye className="h-3.5 w-3.5" />
          View Details
        </button>
      </div>
    </motion.article>
  );
}
