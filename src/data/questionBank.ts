import { Question, QuestionCategory, DifficultyLevel } from '../types';

export const questionBank: Question[] = [
  // Programming - Easy
  {
    id: 'prog-easy-1',
    question: 'What does HTML stand for?',
    answers: [
      { id: 'a1', text: 'Hyper Text Markup Language', isCorrect: true },
      { id: 'a2', text: 'High Tech Modern Language', isCorrect: false },
      { id: 'a3', text: 'Home Tool Markup Language', isCorrect: false },
      { id: 'a4', text: 'Hyperlinks and Text Markup Language', isCorrect: false }
    ],
    category: 'Programming',
    difficulty: 'easy',
    explanation: 'HTML stands for Hyper Text Markup Language. It is the standard markup language for creating web pages.'
  },
  {
    id: 'prog-easy-2',
    question: 'Which symbol is used for single-line comments in JavaScript?',
    answers: [
      { id: 'a1', text: '//', isCorrect: true },
      { id: 'a2', text: '/* */', isCorrect: false },
      { id: 'a3', text: '#', isCorrect: false },
      { id: 'a4', text: '--', isCorrect: false }
    ],
    category: 'Programming',
    difficulty: 'easy',
    explanation: 'In JavaScript, // is used for single-line comments, while /* */ is used for multi-line comments.'
  },
  {
    id: 'prog-easy-3',
    question: 'What is the correct file extension for Python files?',
    answers: [
      { id: 'a1', text: '.py', isCorrect: true },
      { id: 'a2', text: '.python', isCorrect: false },
      { id: 'a3', text: '.pt', isCorrect: false },
      { id: 'a4', text: '.pyt', isCorrect: false }
    ],
    category: 'Programming',
    difficulty: 'easy',
    explanation: 'Python files use the .py extension.'
  },

  // Programming - Medium
  {
    id: 'prog-med-1',
    question: 'What is the time complexity of binary search?',
    answers: [
      { id: 'a1', text: 'O(log n)', isCorrect: true },
      { id: 'a2', text: 'O(n)', isCorrect: false },
      { id: 'a3', text: 'O(n²)', isCorrect: false },
      { id: 'a4', text: 'O(1)', isCorrect: false }
    ],
    category: 'Programming',
    difficulty: 'medium',
    explanation: 'Binary search has O(log n) time complexity because it divides the search space in half with each iteration.'
  },
  {
    id: 'prog-med-2',
    question: 'What does the "async" keyword do in JavaScript?',
    answers: [
      { id: 'a1', text: 'Makes a function return a Promise', isCorrect: true },
      { id: 'a2', text: 'Makes code run faster', isCorrect: false },
      { id: 'a3', text: 'Prevents errors', isCorrect: false },
      { id: 'a4', text: 'Creates a new thread', isCorrect: false }
    ],
    category: 'Programming',
    difficulty: 'medium',
    explanation: 'The async keyword makes a function return a Promise and allows the use of await inside it.'
  },

  // Programming - Hard
  {
    id: 'prog-hard-1',
    question: 'What is a closure in JavaScript?',
    answers: [
      { id: 'a1', text: 'A function that has access to variables in its outer scope', isCorrect: true },
      { id: 'a2', text: 'A method to close browser windows', isCorrect: false },
      { id: 'a3', text: 'A way to terminate loops', isCorrect: false },
      { id: 'a4', text: 'A type of error handling', isCorrect: false }
    ],
    category: 'Programming',
    difficulty: 'hard',
    explanation: 'A closure is a function that retains access to variables from its outer (enclosing) scope even after the outer function has returned.'
  },

  // Science - Easy
  {
    id: 'sci-easy-1',
    question: 'What is the chemical symbol for water?',
    answers: [
      { id: 'a1', text: 'H2O', isCorrect: true },
      { id: 'a2', text: 'HO2', isCorrect: false },
      { id: 'a3', text: 'H3O', isCorrect: false },
      { id: 'a4', text: 'O2H', isCorrect: false }
    ],
    category: 'Science',
    difficulty: 'easy',
    explanation: 'Water is composed of two hydrogen atoms and one oxygen atom, hence H2O.'
  },
  {
    id: 'sci-easy-2',
    question: 'What planet is known as the "Red Planet"?',
    answers: [
      { id: 'a1', text: 'Mars', isCorrect: true },
      { id: 'a2', text: 'Venus', isCorrect: false },
      { id: 'a3', text: 'Jupiter', isCorrect: false },
      { id: 'a4', text: 'Mercury', isCorrect: false }
    ],
    category: 'Science',
    difficulty: 'easy',
    explanation: 'Mars is called the Red Planet due to iron oxide (rust) on its surface.'
  },

  // Science - Medium
  {
    id: 'sci-med-1',
    question: 'What is the powerhouse of the cell?',
    answers: [
      { id: 'a1', text: 'Mitochondria', isCorrect: true },
      { id: 'a2', text: 'Nucleus', isCorrect: false },
      { id: 'a3', text: 'Ribosome', isCorrect: false },
      { id: 'a4', text: 'Chloroplast', isCorrect: false }
    ],
    category: 'Science',
    difficulty: 'medium',
    explanation: 'Mitochondria generate most of the chemical energy needed to power the cell\'s biochemical reactions.'
  },
  {
    id: 'sci-med-2',
    question: 'What is the speed of light in vacuum?',
    answers: [
      { id: 'a1', text: '299,792,458 m/s', isCorrect: true },
      { id: 'a2', text: '300,000,000 m/s exactly', isCorrect: false },
      { id: 'a3', text: '150,000,000 m/s', isCorrect: false },
      { id: 'a4', text: '299,792 m/s', isCorrect: false }
    ],
    category: 'Science',
    difficulty: 'medium',
    explanation: 'The speed of light in vacuum is exactly 299,792,458 meters per second.'
  },

  // Science - Hard
  {
    id: 'sci-hard-1',
    question: 'What is the Heisenberg Uncertainty Principle?',
    answers: [
      { id: 'a1', text: 'You cannot know both position and momentum of a particle precisely', isCorrect: true },
      { id: 'a2', text: 'Energy cannot be created or destroyed', isCorrect: false },
      { id: 'a3', text: 'Matter and energy are equivalent', isCorrect: false },
      { id: 'a4', text: 'Objects in motion stay in motion', isCorrect: false }
    ],
    category: 'Science',
    difficulty: 'hard',
    explanation: 'The Heisenberg Uncertainty Principle states that there is a fundamental limit to the precision with which certain pairs of physical properties can be known simultaneously.'
  },

  // Mathematics - Easy
  {
    id: 'math-easy-1',
    question: 'What is 7 × 8?',
    answers: [
      { id: 'a1', text: '56', isCorrect: true },
      { id: 'a2', text: '54', isCorrect: false },
      { id: 'a3', text: '48', isCorrect: false },
      { id: 'a4', text: '64', isCorrect: false }
    ],
    category: 'Mathematics',
    difficulty: 'easy',
    explanation: '7 multiplied by 8 equals 56.'
  },
  {
    id: 'math-easy-2',
    question: 'What is the value of π (pi) approximately?',
    answers: [
      { id: 'a1', text: '3.14159', isCorrect: true },
      { id: 'a2', text: '3.14', isCorrect: false },
      { id: 'a3', text: '3.16', isCorrect: false },
      { id: 'a4', text: '3.12', isCorrect: false }
    ],
    category: 'Mathematics',
    difficulty: 'easy',
    explanation: 'Pi (π) is approximately 3.14159, though it\'s an irrational number with infinite decimal places.'
  },

  // Mathematics - Medium
  {
    id: 'math-med-1',
    question: 'What is the derivative of x²?',
    answers: [
      { id: 'a1', text: '2x', isCorrect: true },
      { id: 'a2', text: 'x', isCorrect: false },
      { id: 'a3', text: 'x²', isCorrect: false },
      { id: 'a4', text: '2x²', isCorrect: false }
    ],
    category: 'Mathematics',
    difficulty: 'medium',
    explanation: 'The derivative of x² with respect to x is 2x, following the power rule.'
  },
  {
    id: 'math-med-2',
    question: 'What is the Pythagorean theorem?',
    answers: [
      { id: 'a1', text: 'a² + b² = c²', isCorrect: true },
      { id: 'a2', text: 'a + b = c', isCorrect: false },
      { id: 'a3', text: 'a² - b² = c²', isCorrect: false },
      { id: 'a4', text: 'ab = c²', isCorrect: false }
    ],
    category: 'Mathematics',
    difficulty: 'medium',
    explanation: 'The Pythagorean theorem states that in a right triangle, the square of the hypotenuse equals the sum of squares of the other two sides.'
  },

  // Mathematics - Hard
  {
    id: 'math-hard-1',
    question: 'What is the integral of 1/x dx?',
    answers: [
      { id: 'a1', text: 'ln|x| + C', isCorrect: true },
      { id: 'a2', text: '1/x² + C', isCorrect: false },
      { id: 'a3', text: 'x² + C', isCorrect: false },
      { id: 'a4', text: 'e^x + C', isCorrect: false }
    ],
    category: 'Mathematics',
    difficulty: 'hard',
    explanation: 'The integral of 1/x is the natural logarithm of the absolute value of x, plus a constant of integration.'
  },

  // History - Easy
  {
    id: 'hist-easy-1',
    question: 'In which year did World War II end?',
    answers: [
      { id: 'a1', text: '1945', isCorrect: true },
      { id: 'a2', text: '1944', isCorrect: false },
      { id: 'a3', text: '1946', isCorrect: false },
      { id: 'a4', text: '1943', isCorrect: false }
    ],
    category: 'History',
    difficulty: 'easy',
    explanation: 'World War II ended in 1945 with the surrender of Japan in September.'
  },
  {
    id: 'hist-easy-2',
    question: 'Who was the first President of the United States?',
    answers: [
      { id: 'a1', text: 'George Washington', isCorrect: true },
      { id: 'a2', text: 'Thomas Jefferson', isCorrect: false },
      { id: 'a3', text: 'John Adams', isCorrect: false },
      { id: 'a4', text: 'Benjamin Franklin', isCorrect: false }
    ],
    category: 'History',
    difficulty: 'easy',
    explanation: 'George Washington served as the first President of the United States from 1789 to 1797.'
  },

  // History - Medium
  {
    id: 'hist-med-1',
    question: 'What year did the French Revolution begin?',
    answers: [
      { id: 'a1', text: '1789', isCorrect: true },
      { id: 'a2', text: '1776', isCorrect: false },
      { id: 'a3', text: '1799', isCorrect: false },
      { id: 'a4', text: '1804', isCorrect: false }
    ],
    category: 'History',
    difficulty: 'medium',
    explanation: 'The French Revolution began in 1789 with the storming of the Bastille.'
  },

  // Geography - Easy
  {
    id: 'geo-easy-1',
    question: 'What is the capital of France?',
    answers: [
      { id: 'a1', text: 'Paris', isCorrect: true },
      { id: 'a2', text: 'London', isCorrect: false },
      { id: 'a3', text: 'Berlin', isCorrect: false },
      { id: 'a4', text: 'Rome', isCorrect: false }
    ],
    category: 'Geography',
    difficulty: 'easy',
    explanation: 'Paris is the capital and largest city of France.'
  },
  {
    id: 'geo-easy-2',
    question: 'Which is the largest ocean on Earth?',
    answers: [
      { id: 'a1', text: 'Pacific Ocean', isCorrect: true },
      { id: 'a2', text: 'Atlantic Ocean', isCorrect: false },
      { id: 'a3', text: 'Indian Ocean', isCorrect: false },
      { id: 'a4', text: 'Arctic Ocean', isCorrect: false }
    ],
    category: 'Geography',
    difficulty: 'easy',
    explanation: 'The Pacific Ocean is the largest ocean, covering about 46% of Earth\'s water surface.'
  },

  // Geography - Medium
  {
    id: 'geo-med-1',
    question: 'What is the longest river in the world?',
    answers: [
      { id: 'a1', text: 'Nile River', isCorrect: true },
      { id: 'a2', text: 'Amazon River', isCorrect: false },
      { id: 'a3', text: 'Mississippi River', isCorrect: false },
      { id: 'a4', text: 'Yangtze River', isCorrect: false }
    ],
    category: 'Geography',
    difficulty: 'medium',
    explanation: 'The Nile River is generally considered the longest river in the world at approximately 6,650 km.'
  },

  // General Knowledge - Easy
  {
    id: 'gen-easy-1',
    question: 'How many days are in a leap year?',
    answers: [
      { id: 'a1', text: '366', isCorrect: true },
      { id: 'a2', text: '365', isCorrect: false },
      { id: 'a3', text: '364', isCorrect: false },
      { id: 'a4', text: '367', isCorrect: false }
    ],
    category: 'General Knowledge',
    difficulty: 'easy',
    explanation: 'A leap year has 366 days, with February having 29 days instead of 28.'
  },
  {
    id: 'gen-easy-2',
    question: 'What color is produced when blue and yellow are mixed?',
    answers: [
      { id: 'a1', text: 'Green', isCorrect: true },
      { id: 'a2', text: 'Orange', isCorrect: false },
      { id: 'a3', text: 'Purple', isCorrect: false },
      { id: 'a4', text: 'Brown', isCorrect: false }
    ],
    category: 'General Knowledge',
    difficulty: 'easy',
    explanation: 'Mixing blue and yellow produces green.'
  },

  // General Knowledge - Medium
  {
    id: 'gen-med-1',
    question: 'What is the smallest bone in the human body?',
    answers: [
      { id: 'a1', text: 'Stapes (in the ear)', isCorrect: true },
      { id: 'a2', text: 'Femur', isCorrect: false },
      { id: 'a3', text: 'Radius', isCorrect: false },
      { id: 'a4', text: 'Patella', isCorrect: false }
    ],
    category: 'General Knowledge',
    difficulty: 'medium',
    explanation: 'The stapes, located in the middle ear, is the smallest bone in the human body.'
  },

  // Literature - Easy
  {
    id: 'lit-easy-1',
    question: 'Who wrote "Romeo and Juliet"?',
    answers: [
      { id: 'a1', text: 'William Shakespeare', isCorrect: true },
      { id: 'a2', text: 'Charles Dickens', isCorrect: false },
      { id: 'a3', text: 'Jane Austen', isCorrect: false },
      { id: 'a4', text: 'Mark Twain', isCorrect: false }
    ],
    category: 'Literature',
    difficulty: 'easy',
    explanation: 'William Shakespeare wrote the tragedy "Romeo and Juliet" in the early part of his career.'
  },

  // Literature - Medium
  {
    id: 'lit-med-1',
    question: 'What is the first book in the Harry Potter series?',
    answers: [
      { id: 'a1', text: 'Harry Potter and the Philosopher\'s Stone', isCorrect: true },
      { id: 'a2', text: 'Harry Potter and the Chamber of Secrets', isCorrect: false },
      { id: 'a3', text: 'Harry Potter and the Prisoner of Azkaban', isCorrect: false },
      { id: 'a4', text: 'Harry Potter and the Goblet of Fire', isCorrect: false }
    ],
    category: 'Literature',
    difficulty: 'medium',
    explanation: 'The first Harry Potter book is "Harry Potter and the Philosopher\'s Stone" (or "Sorcerer\'s Stone" in the US).'
  }
];

export function getQuestionsByDifficulty(difficulty: DifficultyLevel): Question[] {
  return questionBank.filter(q => q.difficulty === difficulty);
}

export function getQuestionsByCategory(category: QuestionCategory): Question[] {
  return questionBank.filter(q => q.category === category);
}

export function getRandomQuestions(count: number, difficulty?: DifficultyLevel): Question[] {
  const pool = difficulty
    ? getQuestionsByDifficulty(difficulty)
    : questionBank;

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
