import { motion } from 'framer-motion';
import { ArrowDown, Clapperboard, Sparkles, Star } from 'lucide-react';

const FLOATING_POSTERS = [
  {
    title: 'Interstellar',
    rating: '8.7',
    genre: 'Sci-Fi',
    image:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=400&q=75',
    position: 'left-2 top-8 lg:left-8 lg:top-12',
    rotate: -8,
    delay: 0,
  },
  {
    title: 'Inception',
    rating: '8.8',
    genre: 'Thriller',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=75',
    position: 'right-2 top-10 lg:right-8 lg:top-14',
    rotate: 7,
    delay: 0.4,
  },
  {
    title: 'La La Land',
    rating: '8.0',
    genre: 'Romance',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=75',
    position: 'left-6 bottom-6 lg:left-16 lg:bottom-8',
    rotate: 5,
    delay: 0.8,
  },
  {
    title: 'Dune: Part Two',
    rating: '8.5',
    genre: 'Adventure',
    image:
      'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=400&q=75',
    position: 'right-6 bottom-4 xl:right-12 xl:bottom-6',
    rotate: -6,
    delay: 1.1,
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/5 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Ambient Futuristic Gradients */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-120px] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/25 via-blue-600/20 to-pink-500/25 blur-[130px]" />
        <div className="absolute bottom-[-100px] left-1/4 h-[260px] w-[360px] rounded-full bg-blue-600/15 blur-[110px]" />
        <div className="absolute right-1/4 bottom-[-80px] h-[240px] w-[340px] rounded-full bg-pink-600/15 blur-[110px]" />
      </div>

      {/* Floating Cinematic Poster Cards (visible on md+) */}
      <div className="pointer-events-none mx-auto max-w-7xl">
        {FLOATING_POSTERS.map((poster) => (
          <motion.div
            key={poster.title}
            initial={{ opacity: 0, y: 20, rotate: poster.rotate }}
            animate={{
              opacity: 0.55,
              y: [0, -10, 0],
              rotate: poster.rotate,
            }}
            transition={{
              opacity: { duration: 0.8, delay: poster.delay * 0.4 },
              y: {
                duration: 5 + poster.delay,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: poster.delay,
              },
            }}
            className={`absolute hidden w-36 overflow-hidden rounded-2xl border border-white/15 bg-[#0F1428]/80 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-md xl:block xl:w-44 ${poster.position}`}
          >
            <div className="relative h-44 w-full lg:h-52">
              <img
                src={poster.image}
                alt={poster.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B16] via-[#080B16]/25 to-transparent" />
              <div className="absolute right-2.5 bottom-2.5 left-2.5">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-200">
                  <span className="truncate">{poster.title}</span>
                  <span className="ml-1 inline-flex items-center gap-0.5 text-amber-300">
                    <Star className="h-3 w-3 fill-amber-300" />
                    {poster.rating}
                  </span>
                </div>
                <span className="text-[10px] text-violet-300">{poster.genre}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Central Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200 shadow-[0_0_24px_rgba(139,92,246,0.25)] backdrop-blur-md"
        >
          <Clapperboard className="h-3.5 w-3.5 text-pink-400" />
          <span>Next-Gen Neural Cinema Discovery</span>
          <Sparkles className="h-3.5 w-3.5 text-blue-400" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Discover Your Next{' '}
          <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
            Favourite Movie
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl"
        >
          Tell us what you&apos;re in the mood for, and let AI find the perfect movie for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#discover"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-pink-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(236,72,153,0.6)]"
          >
            <span>Explore Recommendations</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
