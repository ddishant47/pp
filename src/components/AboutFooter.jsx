import { Cpu, Film, SlidersHorizontal, Sparkles } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function AboutFooter() {
  return (
    <footer id="about" className="border-t border-white/10 bg-[#060913]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-pink-500">
                <Film className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold text-white">CineMatch AI</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              A futuristic AI-powered cinema discovery platform built to match your exact mood,
              taste, and storytelling cravings.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-300">
              <SlidersHorizontal className="h-4 w-4" />
              Structured Filter Engine
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Precision discovery across IMDb rating, genre, language, and release era with a
              clean JSON contract ready for backend queries.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-pink-300">
              <Cpu className="h-4 w-4" />
              Natural Language AI
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Describe plot twists, emotional arcs, or themes in plain English and get curated
              matches powered by semantic recommendation pipelines.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {CURRENT_YEAR} CineMatch AI. Built with React, Tailwind CSS &amp; Framer Motion.</p>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            Ready for Python AI Backend Integration
          </span>
        </div>
      </div>
    </footer>
  );
}
