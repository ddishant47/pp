import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lock,
  SlidersHorizontal,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  AI_EXAMPLE_PROMPTS,
  GENRE_OPTIONS,
  LANGUAGE_OPTIONS,
  RATING_OPTIONS,
  YEAR_OPTIONS,
} from '../data/mockMovies';

const MAX_AI_CHARS = 500;

export default function DiscoverySection({
  activeMode,
  onModeChange,
  filters,
  onFilterChange,
  aiDescription,
  onAiDescriptionChange,
  onFilterSubmit,
  onAiSubmit,
  isLoading,
  validationError,
}) {
  const isFilterActive = activeMode === 'filters';
  const isAiActive = activeMode === 'ai';

  const handleFilterFormSubmit = (e) => {
    e.preventDefault();
    if (!isFilterActive || isLoading) return;
    onFilterSubmit();
  };

  const handleAiFormSubmit = (e) => {
    e.preventDefault();
    if (!isAiActive || isLoading) return;
    onAiSubmit();
  };

  return (
    <section id="discover" className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Section Header + Active Method Indicator */}
      <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <div>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            How Would You Like to Discover?
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Choose one discovery method at a time — switch seamlessly anytime.
          </p>
        </div>

        {/* Live Active Search Method Pill */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0F1428]/90 px-4 py-2 text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isFilterActive
                ? 'bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.9)]'
                : 'bg-pink-400 shadow-[0_0_10px_rgba(236,72,153,0.9)]'
            }`}
          />
          <span className="text-slate-400">Active Method:</span>
          <span className="font-semibold text-white">
            {isFilterActive ? 'Option A · Filter Search' : 'Option B · AI Description'}
          </span>
        </div>
      </div>

      {/* Mode Switcher Tabs (Quick Toggle) */}
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-2xl border border-white/10 bg-[#0D1224] p-1.5 shadow-inner">
          <button
            type="button"
            onClick={() => onModeChange('filters')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
              isFilterActive
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.45)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Option A: Filters
          </button>

          <button
            type="button"
            onClick={() => onModeChange('ai')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
              isAiActive
                ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-[0_0_20px_rgba(236,72,153,0.45)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wand2 className="h-4 w-4" />
            Option B: Search Using AI
          </button>
        </div>
      </div>

      {/* Validation Alert */}
      {validationError && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          role="alert"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{validationError}</span>
        </motion.div>
      )}

      {/* Two Discovery Cards */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {/* OPTION A: Find Movies Using Filters */}
        <motion.div
          layout
          onClick={() => {
            if (!isFilterActive) onModeChange('filters');
          }}
          animate={{
            scale: isFilterActive ? 1 : 0.985,
            opacity: isFilterActive ? 1 : 0.6,
          }}
          transition={{ duration: 0.25 }}
          className={`relative rounded-3xl p-[1.5px] transition-all duration-300 ${
            isFilterActive
              ? 'bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 shadow-[0_0_40px_rgba(59,130,246,0.28)]'
              : 'cursor-pointer bg-white/10 hover:bg-white/20'
          }`}
        >
          <form
            onSubmit={handleFilterFormSubmit}
            className="glass-panel flex h-full flex-col justify-between rounded-[22.5px] p-6 sm:p-8"
          >
            <div>
              {/* Card Header */}
              <div className="mb-6 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                      isFilterActive
                        ? 'border-blue-400/50 bg-blue-500/20 text-blue-300'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    <SlidersHorizontal className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                      Option A
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      Find Movies Using Filters
                    </h3>
                  </div>
                </div>

                {isFilterActive ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-blue-400/40 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-200">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-400">
                    <Lock className="h-3 w-3" />
                    Click to enable
                  </span>
                )}
              </div>

              {/* Four Filter Dropdowns */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* 1. IMDb Rating */}
                <div>
                  <label
                    htmlFor="filter-rating"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    IMDb Rating
                  </label>
                  <select
                    id="filter-rating"
                    disabled={!isFilterActive || isLoading}
                    value={filters.rating}
                    onChange={(e) =>
                      onFilterChange('rating', e.target.value ? Number(e.target.value) : '')
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {RATING_OPTIONS.map((opt) => (
                      <option key={opt.label} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Genre */}
                <div>
                  <label
                    htmlFor="filter-genre"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Genre
                  </label>
                  <select
                    id="filter-genre"
                    disabled={!isFilterActive || isLoading}
                    value={filters.genre}
                    onChange={(e) => onFilterChange('genre', e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {GENRE_OPTIONS.map((genre) => (
                      <option key={genre} value={genre}>
                        {genre}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. Language */}
                <div>
                  <label
                    htmlFor="filter-language"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Language
                  </label>
                  <select
                    id="filter-language"
                    disabled={!isFilterActive || isLoading}
                    value={filters.language}
                    onChange={(e) => onFilterChange('language', e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4. Release Year */}
                <div>
                  <label
                    htmlFor="filter-year"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Release Year
                  </label>
                  <select
                    id="filter-year"
                    disabled={!isFilterActive || isLoading}
                    value={filters.year}
                    onChange={(e) => onFilterChange('year', e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {YEAR_OPTIONS.map((opt) => (
                      <option key={opt.label} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Filter Submit Button */}
            <div className="mt-8">
              <button
                type="submit"
                disabled={!isFilterActive || isLoading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.4)] transition-all duration-300 hover:shadow-[0_0_32px_rgba(99,102,241,0.65)] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                <span>Find My Movies</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        </motion.div>

        {/* OPTION B: Search Using AI */}
        <motion.div
          layout
          onClick={() => {
            if (!isAiActive) onModeChange('ai');
          }}
          animate={{
            scale: isAiActive ? 1 : 0.985,
            opacity: isAiActive ? 1 : 0.6,
          }}
          transition={{ duration: 0.25 }}
          className={`relative rounded-3xl p-[1.5px] transition-all duration-300 ${
            isAiActive
              ? 'bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 shadow-[0_0_40px_rgba(236,72,153,0.3)]'
              : 'cursor-pointer bg-white/10 hover:bg-white/20'
          }`}
        >
          <form
            onSubmit={handleAiFormSubmit}
            className="glass-panel flex h-full flex-col justify-between rounded-[22.5px] p-6 sm:p-8"
          >
            <div>
              {/* Card Header */}
              <div className="mb-6 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                      isAiActive
                        ? 'border-pink-400/50 bg-pink-500/20 text-pink-300'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-pink-400">
                      Option B
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      Search Using AI
                    </h3>
                  </div>
                </div>

                {isAiActive ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-pink-400/40 bg-pink-500/15 px-3 py-1 text-xs font-semibold text-pink-200">
                    <CheckCircle2 className="h-3.5 w-3.5 text-pink-400" />
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-400">
                    <Lock className="h-3 w-3" />
                    Click to enable
                  </span>
                )}
              </div>

              {/* AI Prompt Textarea */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="ai-movie-description"
                    className="text-xs font-medium text-slate-300"
                  >
                    Describe your ideal movie mood, plot, or vibe
                  </label>
                  <span
                    className={`text-xs font-mono ${
                      aiDescription.length >= MAX_AI_CHARS ? 'text-pink-400' : 'text-slate-400'
                    }`}
                  >
                    {aiDescription.length} / {MAX_AI_CHARS}
                  </span>
                </div>

                <textarea
                  id="ai-movie-description"
                  rows={4}
                  maxLength={MAX_AI_CHARS}
                  disabled={!isAiActive || isLoading}
                  value={aiDescription}
                  onChange={(e) => onAiDescriptionChange(e.target.value)}
                  placeholder={`Describe the movie you're looking for...\n\nExample: I want a mind-bending sci-fi movie involving time travel, parallel universes, and unexpected plot twists.`}
                  className="w-full resize-none rounded-2xl border border-white/15 bg-[#0A0F20] p-4 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>

              {/* Clickable Example Prompts */}
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Try an example prompt:
                </p>
                <div className="flex flex-wrap gap-2">
                  {AI_EXAMPLE_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={!isAiActive || isLoading}
                      onClick={(e) => {
                        e.stopPropagation();
                        onAiDescriptionChange(prompt);
                      }}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-left text-xs text-slate-300 transition hover:border-pink-400/50 hover:bg-pink-500/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Submit Button */}
            <div className="mt-6">
              <button
                type="submit"
                disabled={!isAiActive || isLoading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(236,72,153,0.42)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(236,72,153,0.68)] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                <span>Discover with AI</span>
                <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
