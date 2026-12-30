/**
 * Filter dropdown options and AI prompt presets for CineMatch AI.
 */

export const RATING_OPTIONS = [
  { label: 'Any Rating', value: '' },
  { label: '9+', value: 9 },
  { label: '8+', value: 8 },
  { label: '7+', value: 7 },
  { label: '6+', value: 6 },
  { label: '5+', value: 5 },
];

export const GENRE_OPTIONS = [
  'Any Genre',
  'Action',
  'Adventure',
  'Comedy',
  'Drama',
  'Horror',
  'Thriller',
  'Romance',
  'Sci-Fi',
  'Fantasy',
  'Mystery',
  'Animation',
  'Documentary',
];

export const LANGUAGE_OPTIONS = [
  'Any Language',
  'English',
  'Hindi',
  'Spanish',
  'Korean',
  'Japanese',
  'French',
  'German',
];

export const YEAR_OPTIONS = [
  { label: 'Any Year', value: '' },
  { label: '2020–2026', value: '2020-2026' },
  { label: '2010–2019', value: '2010-2019' },
  { label: '2000–2009', value: '2000-2009' },
  { label: '1990–1999', value: '1990-1999' },
  { label: 'Before 1990', value: 'before-1990' },
];

export const AI_EXAMPLE_PROMPTS = [
  'A movie about time travel and alternate realities.',
  'An emotional romantic movie with a heartbreaking ending.',
  'A psychological thriller with unexpected twists.',
  'An adventure movie set in space.',
];

/**
 * Curated mock movie dataset used until the Python AI backend is connected.
 * Each record matches the expected backend response schema.
 */
export const MOCK_MOVIES = [
  {
    id: 'tt0816692',
    title: 'Interstellar',
    year: 2014,
    rating: 8.7,
    genre: 'Sci-Fi',
    secondaryGenres: ['Adventure', 'Drama'],
    language: 'English',
    runtime: '2h 49m',
    director: 'Christopher Nolan',
    description:
      'When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.',
    aiReason: 'Matches deep-space exploration, time dilation, and emotional sci-fi stakes.',
    poster:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80',
    keywords: ['space', 'time travel', 'black hole', 'adventure', 'sci-fi', 'relativity', 'emotional'],
  },
  {
    id: 'tt1375666',
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    genre: 'Sci-Fi',
    secondaryGenres: ['Action', 'Thriller'],
    language: 'English',
    runtime: '2h 28m',
    director: 'Christopher Nolan',
    description:
      'A skilled thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    aiReason: 'Mind-bending layered realities with high-stakes psychological twists.',
    poster:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    keywords: ['mind-bending', 'dreams', 'parallel', 'twists', 'heist', 'thriller', 'sci-fi'],
  },
  {
    id: 'tt6710474',
    title: 'Everything Everywhere All at Once',
    year: 2022,
    rating: 7.8,
    genre: 'Sci-Fi',
    secondaryGenres: ['Action', 'Adventure', 'Comedy'],
    language: 'English',
    runtime: '2h 19m',
    director: 'Daniel Kwan, Daniel Scheinert',
    description:
      'A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have led.',
    aiReason: 'Explores parallel universes, alternate realities, and heartfelt family drama.',
    poster:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    keywords: ['multiverse', 'parallel universes', 'alternate realities', 'time', 'sci-fi', 'comedy'],
  },
  {
    id: 'tt6751668',
    title: 'Parasite',
    year: 2019,
    rating: 8.5,
    genre: 'Thriller',
    secondaryGenres: ['Drama', 'Comedy'],
    language: 'Korean',
    runtime: '2h 12m',
    director: 'Bong Joon Ho',
    description:
      'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    aiReason: 'Razor-sharp psychological tension with unforgettable third-act twists.',
    poster:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80',
    keywords: ['thriller', 'twists', 'psychological', 'korean', 'class', 'dark comedy'],
  },
  {
    id: 'tt2543164',
    title: 'Arrival',
    year: 2016,
    rating: 7.9,
    genre: 'Sci-Fi',
    secondaryGenres: ['Drama', 'Mystery'],
    language: 'English',
    runtime: '1h 56m',
    director: 'Denis Villeneuve',
    description:
      'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.',
    aiReason: 'Cerebral time-perception narrative with a deeply moving emotional core.',
    poster:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80',
    keywords: ['aliens', 'time', 'linguistics', 'mystery', 'sci-fi', 'emotional', 'twists'],
  },
  {
    id: 'tt5311514',
    title: 'Your Name.',
    year: 2016,
    rating: 8.4,
    genre: 'Animation',
    secondaryGenres: ['Romance', 'Fantasy'],
    language: 'Japanese',
    runtime: '1h 46m',
    director: 'Makoto Shinkai',
    description:
      'Two teenagers share a profound, magical connection upon discovering they are swapping bodies across time and distance.',
    aiReason: 'Blends time-crossed romance, supernatural mystery, and breathtaking visuals.',
    poster:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    keywords: ['romance', 'time travel', 'animation', 'japanese', 'emotional', 'heartbreaking', 'fantasy'],
  },
  {
    id: 'tt3783958',
    title: 'La La Land',
    year: 2016,
    rating: 8.0,
    genre: 'Romance',
    secondaryGenres: ['Drama', 'Comedy'],
    language: 'English',
    runtime: '2h 8m',
    director: 'Damien Chazelle',
    description:
      'While navigating their careers in Los Angeles, a jazz pianist and an aspiring actress fall in love while attempting to reconcile their aspirations for the future.',
    aiReason: 'Bittersweet, visually dazzling romance with a famously heartbreaking finale.',
    poster:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
    keywords: ['romance', 'emotional', 'heartbreaking', 'ending', 'music', 'love', 'drama'],
  },
  {
    id: 'tt1130884',
    title: 'Shutter Island',
    year: 2010,
    rating: 8.2,
    genre: 'Mystery',
    secondaryGenres: ['Thriller'],
    language: 'English',
    runtime: '2h 18m',
    director: 'Martin Scorsese',
    description:
      'In 1954, a U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane.',
    aiReason: 'Atmospheric psychological thriller built around an iconic final twist.',
    poster:
      'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
    keywords: ['psychological', 'thriller', 'mystery', 'twists', 'detective', 'island'],
  },
  {
    id: 'tt1187043',
    title: '3 Idiots',
    year: 2009,
    rating: 8.4,
    genre: 'Comedy',
    secondaryGenres: ['Drama'],
    language: 'Hindi',
    runtime: '2h 50m',
    director: 'Rajkumar Hirani',
    description:
      'Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently.',
    aiReason: 'Heartwarming Indian comedy-drama celebrating friendship and curiosity.',
    poster:
      'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=600&q=80',
    keywords: ['comedy', 'drama', 'hindi', 'friendship', 'emotional', 'college'],
  },
  {
    id: 'tt0457430',
    title: "Pan's Labyrinth",
    year: 2006,
    rating: 8.2,
    genre: 'Fantasy',
    secondaryGenres: ['Drama', 'Mystery'],
    language: 'Spanish',
    runtime: '1h 58m',
    director: 'Guillermo del Toro',
    description:
      'In the Falangist Spain of 1944, the bookish young stepdaughter of a sadistic army officer escapes into an eerie but captivating fantasy world.',
    aiReason: 'Dark, poetic fantasy filled with haunting imagery and emotional depth.',
    poster:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    keywords: ['fantasy', 'spanish', 'dark', 'magical', 'drama', 'heartbreaking'],
  },
  {
    id: 'tt5753856',
    title: 'Dark: The Labyrinth of Time',
    year: 2020,
    rating: 8.7,
    genre: 'Mystery',
    secondaryGenres: ['Sci-Fi', 'Thriller'],
    language: 'German',
    runtime: '2h 15m',
    director: 'Baran bo Odar',
    description:
      'A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending conspiracy spanning three generations and parallel timelines.',
    aiReason: 'Intricate German time-travel puzzle with relentless plot twists.',
    poster:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    keywords: ['time travel', 'german', 'mystery', 'parallel', 'twists', 'sci-fi'],
  },
  {
    id: 'tt0211915',
    title: 'Amélie',
    year: 2001,
    rating: 8.3,
    genre: 'Romance',
    secondaryGenres: ['Comedy'],
    language: 'French',
    runtime: '2h 2m',
    director: 'Jean-Pierre Jeunet',
    description:
      'Despite being caught in her imaginative world, Amélie, a young waitress in Montmartre, decides to help people find happiness in their lives.',
    aiReason: 'Whimsical Parisian romance brimming with charm and visual poetry.',
    poster:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    keywords: ['romance', 'french', 'comedy', 'whimsical', 'paris', 'feel-good'],
  },
  {
    id: 'tt3659388',
    title: 'The Martian',
    year: 2015,
    rating: 8.0,
    genre: 'Adventure',
    secondaryGenres: ['Sci-Fi', 'Drama'],
    language: 'English',
    runtime: '2h 24m',
    director: 'Ridley Scott',
    description:
      'An astronaut becomes stranded on Mars after his team assume him dead, and must rely on his ingenuity to find a way to signal to Earth that he is alive.',
    aiReason: 'High-stakes space survival adventure driven by wit, science, and optimism.',
    poster:
      'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=600&q=80',
    keywords: ['space', 'mars', 'adventure', 'survival', 'sci-fi', 'astronaut'],
  },
  {
    id: 'tt15239678',
    title: 'Dune: Part Two',
    year: 2024,
    rating: 8.5,
    genre: 'Sci-Fi',
    secondaryGenres: ['Action', 'Adventure'],
    language: 'English',
    runtime: '2h 46m',
    director: 'Denis Villeneuve',
    description:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    aiReason: 'Monumental space-opera spectacle with mythic scope and thunderous sound.',
    poster:
      'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80',
    keywords: ['space', 'sci-fi', 'adventure', 'action', 'epic', 'desert'],
  },
  {
    id: 'tt5052448',
    title: 'Get Out',
    year: 2017,
    rating: 7.8,
    genre: 'Horror',
    secondaryGenres: ['Mystery', 'Thriller'],
    language: 'English',
    runtime: '1h 44m',
    director: 'Jordan Peele',
    description:
      'A young African-American visits his white girlfriend’s parents for the weekend, where his simmering uneasiness about their reception eventually reaches a boiling point.',
    aiReason: 'Razor-sharp psychological horror with escalating dread and clever twists.',
    poster:
      'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
    keywords: ['horror', 'psychological', 'thriller', 'mystery', 'twists'],
  },
  {
    id: 'tt0083658',
    title: 'Blade Runner',
    year: 1982,
    rating: 8.1,
    genre: 'Sci-Fi',
    secondaryGenres: ['Mystery', 'Thriller'],
    language: 'English',
    runtime: '1h 57m',
    director: 'Ridley Scott',
    description:
      'A blade runner must pursue and terminate four replicants who stole a ship in space and have returned to Earth to find their creator.',
    aiReason: 'Foundational cyberpunk noir questioning memory, identity, and humanity.',
    poster:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    keywords: ['sci-fi', 'cyberpunk', 'noir', 'classic', 'space', 'mystery'],
  },
  {
    id: 'tt0111161',
    title: 'The Shawshank Redemption',
    year: 1994,
    rating: 9.3,
    genre: 'Drama',
    secondaryGenres: [],
    language: 'English',
    runtime: '2h 22m',
    director: 'Frank Darabont',
    description:
      'Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.',
    aiReason: 'Timeless, deeply moving drama about hope, perseverance, and friendship.',
    poster:
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=600&q=80',
    keywords: ['drama', 'classic', 'redemption', 'emotional', 'friendship'],
  },
  {
    id: 'tt7775622',
    title: 'Free Solo',
    year: 2018,
    rating: 8.1,
    genre: 'Documentary',
    secondaryGenres: ['Adventure'],
    language: 'English',
    runtime: '1h 40m',
    director: 'Elizabeth Chai Vasarhelyi, Jimmy Chin',
    description:
      'Follow Alex Honnold as he becomes the first person to ever free solo climb Yosemite’s 3,000-foot high El Capitan wall with no ropes or safety gear.',
    aiReason: 'Breathtaking real-life tension and awe-inspiring human determination.',
    poster:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
    keywords: ['documentary', 'adventure', 'climbing', 'thriller', 'real'],
  },
];
