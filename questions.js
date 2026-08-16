/**
 * Quiz Questions Dataset
 * Contains curated multiple-choice questions categorized by topic and difficulty level.
 */

const QUIZ_CATEGORIES = [
  { id: 'all', name: 'All Topics', icon: '⚡', description: 'Mixed questions from all categories' },
  { id: 'tech', name: 'Web Dev & Tech', icon: '💻', description: 'JavaScript, CSS, HTML & Computer Science' },
  { id: 'science', name: 'Science & Space', icon: '🚀', description: 'Physics, Astronomy, Biology & Chemistry' },
  { id: 'history', name: 'History & World', icon: '🏛️', description: 'Ancient history, landmarks & global trivia' },
  { id: 'pop', name: 'Pop Culture & Media', icon: '🎬', description: 'Movies, gaming, music & modern culture' }
];

const DEFAULT_QUESTIONS = [
  // --- TECH & WEB DEV ---
  {
    id: 101,
    category: 'tech',
    difficulty: 'easy',
    question: 'Which HTML attribute is used to define inline styles?',
    options: ['class', 'style', 'styles', 'font'],
    correct: 1,
    explanation: 'The `style` attribute is used to apply inline CSS styles directly to an HTML element.'
  },
  {
    id: 102,
    category: 'tech',
    difficulty: 'easy',
    question: 'In JavaScript, which keyword is used to declare a block-scoped variable that can be reassigned?',
    options: ['var', 'const', 'let', 'static'],
    correct: 2,
    explanation: '`let` declares block-scoped local variables that can be reassigned later. `const` creates read-only references.'
  },
  {
    id: 103,
    category: 'tech',
    difficulty: 'medium',
    question: 'What will `typeof NaN` evaluate to in JavaScript?',
    options: ['"number"', '"nan"', '"undefined"', '"object"'],
    correct: 0,
    explanation: 'Despite standing for "Not-a-Number", `NaN` is technically a numeric data type in JavaScript specification.'
  },
  {
    id: 104,
    category: 'tech',
    difficulty: 'medium',
    question: 'Which CSS layout mode is specifically designed for 1-dimensional layouts (rows or columns)?',
    options: ['CSS Grid', 'Float', 'Flexbox', 'Position absolute'],
    correct: 2,
    explanation: 'Flexbox (Flexible Box Layout) is optimized for 1D layouts along a single axis (row or column).'
  },
  {
    id: 105,
    category: 'tech',
    difficulty: 'hard',
    question: 'What is the purpose of the JavaScript Event Loop?',
    options: [
      'To compile JavaScript code into machine bytecode',
      'To monitor the Call Stack and Callback Queue for asynchronous execution',
      'To manage CSS render pipelines in the browser engine',
      'To allocate heap memory for global variables'
    ],
    correct: 1,
    explanation: 'The Event Loop continuously checks if the Call Stack is empty and moves queued asynchronous callbacks to the Call Stack.'
  },
  {
    id: 106,
    category: 'tech',
    difficulty: 'hard',
    question: 'Which HTTP status code signifies "201 Created"?',
    options: ['200', '201', '204', '301'],
    correct: 1,
    explanation: 'HTTP 201 Created indicates that the request has succeeded and led to the creation of a new resource.'
  },

  // --- SCIENCE & SPACE ---
  {
    id: 201,
    category: 'science',
    difficulty: 'easy',
    question: 'What is the chemical symbol for Gold?',
    options: ['Go', 'Gd', 'Au', 'Ag'],
    correct: 2,
    explanation: 'The chemical symbol `Au` comes from the Latin word for gold, *Aurum*.'
  },
  {
    id: 202,
    category: 'science',
    difficulty: 'easy',
    question: 'Which planet is known as the "Red Planet"?',
    options: ['Venus', 'Jupiter', 'Mars', 'Mercury'],
    correct: 2,
    explanation: 'Mars appears red due to the iron oxide (rust) prevalent on its surface.'
  },
  {
    id: 203,
    category: 'science',
    difficulty: 'medium',
    question: 'What is the speed of light in a vacuum approximately?',
    options: ['300,000 km/s', '150,000 km/s', '1,000,000 km/s', '30,000 km/s'],
    correct: 0,
    explanation: 'Light travels through vacuum at approximately 299,792,458 meters per second (~300,000 km/s).'
  },
  {
    id: 204,
    category: 'science',
    difficulty: 'medium',
    question: 'Which organelle is often referred to as the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'],
    correct: 2,
    explanation: 'Mitochondria generate ATP (adenosine triphosphate), the primary chemical energy currency of eukaryotic cells.'
  },
  {
    id: 205,
    category: 'science',
    difficulty: 'hard',
    question: 'What particle is responsible for giving other fundamental particles mass in the Standard Model?',
    options: ['Photon', 'Gluon', 'Higgs Boson', 'Neutrino'],
    correct: 2,
    explanation: 'The Higgs Boson is associated with the Higgs field, which imparts mass to fundamental particles.'
  },

  // --- HISTORY & WORLD ---
  {
    id: 301,
    category: 'history',
    difficulty: 'easy',
    question: 'In which year did the Titanic sink?',
    options: ['1905', '1912', '1918', '1923'],
    correct: 1,
    explanation: 'The RMS Titanic sank on April 15, 1912 after hitting an iceberg on its maiden voyage.'
  },
  {
    id: 302,
    category: 'history',
    difficulty: 'easy',
    question: 'Which ancient wonder of the world was located in Alexandria, Egypt?',
    options: ['Hanging Gardens', 'Colossus of Rhodes', 'Lighthouse of Alexandria', 'Statue of Zeus'],
    correct: 2,
    explanation: 'The Pharos of Alexandria (Lighthouse of Alexandria) was a landmark ancient lighthouse built in Egypt.'
  },
  {
    id: 303,
    category: 'history',
    difficulty: 'medium',
    question: 'Who was the first woman to win a Nobel Prize?',
    options: ['Rosalind Franklin', 'Marie Curie', 'Ada Lovelace', 'Florence Nightingale'],
    correct: 1,
    explanation: 'Marie Curie won the Nobel Prize in Physics in 1903 (and later Chemistry in 1911), making her the first woman recipient and sole two-field winner.'
  },
  {
    id: 304,
    category: 'history',
    difficulty: 'medium',
    question: 'Which African nation remained uncolonized during the "Scramble for Africa" (along with Liberia)?',
    options: ['Ethiopia', 'Kenya', 'Nigeria', 'Egypt'],
    correct: 0,
    explanation: 'Ethiopia successfully defended its sovereignty, notably defeating Italian invasion attempts at the Battle of Adwa in 1896.'
  },
  {
    id: 305,
    category: 'history',
    difficulty: 'hard',
    question: 'The Peace of Westphalia in 1648 ended which major European conflict?',
    options: ['Seven Years\' War', 'Thirty Years\' War', 'Napoleonic Wars', 'Hundred Years\' War'],
    correct: 1,
    explanation: 'The Treaties of Westphalia concluded the Thirty Years\' War in the Holy Roman Empire, establishing modern state sovereignty.'
  },

  // --- POP CULTURE & MEDIA ---
  {
    id: 401,
    category: 'pop',
    difficulty: 'easy',
    question: 'Who directed the movies *Jurassic Park*, *Jaws*, and *E.T.*?',
    options: ['George Lucas', 'Steven Spielberg', 'Christopher Nolan', 'James Cameron'],
    correct: 1,
    explanation: 'Steven Spielberg directed all three iconic blockbuster movies.'
  },
  {
    id: 402,
    category: 'pop',
    difficulty: 'easy',
    question: 'Which video game franchise features a protagonist named Link?',
    options: ['Final Fantasy', 'The Legend of Zelda', 'Kingdom Hearts', 'Dark Souls'],
    correct: 1,
    explanation: 'Link is the hero who frequently rescues Princess Zelda in Nintendo\'s *The Legend of Zelda* franchise.'
  },
  {
    id: 403,
    category: 'pop',
    difficulty: 'medium',
    question: 'What is the highest-grossing movie of all time (unadjusted for inflation)?',
    options: ['Avengers: Endgame', 'Titanic', 'Avatar', 'Star Wars: The Force Awakens'],
    correct: 2,
    explanation: '*Avatar* (2009) directed by James Cameron remains the highest-grossing film worldwide.'
  },
  {
    id: 404,
    category: 'pop',
    difficulty: 'medium',
    question: 'Which music band released the album *The Dark Side of the Moon* in 1973?',
    options: ['The Beatles', 'Led Zeppelin', 'Pink Floyd', 'Queen'],
    correct: 2,
    explanation: '*The Dark Side of the Moon* is Pink Floyd\'s landmark 8th studio album, staying on billboard charts for over 900 weeks.'
  },
  {
    id: 405,
    category: 'pop',
    difficulty: 'hard',
    question: 'In the TV series *Breaking Bad*, what chemical element symbol is highlighted first in the opening title sequence?',
    options: ['Br (Bromine)', 'Ba (Barium)', 'Fe (Iron)', 'Cl (Chlorine)'],
    correct: 0,
    explanation: 'The opening title sequence displays **Br** (Bromine, atomic number 35) followed by **Ba** (Barium, atomic number 56).'
  }
];
