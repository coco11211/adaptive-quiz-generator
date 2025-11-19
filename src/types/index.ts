export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export type QuestionCategory =
  | 'General Knowledge'
  | 'Science'
  | 'Mathematics'
  | 'History'
  | 'Geography'
  | 'Programming'
  | 'Literature';

export interface Answer {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  question: string;
  answers: Answer[];
  category: QuestionCategory;
  difficulty: DifficultyLevel;
  explanation?: string;
}

export interface QuizSession {
  id: string;
  startTime: number;
  endTime?: number;
  currentQuestionIndex: number;
  questions: Question[];
  userAnswers: Map<string, string>; // questionId -> answerId
  score: number;
  isComplete: boolean;
}

export interface QuizResult {
  sessionId: string;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  difficulty: DifficultyLevel;
  timeTaken: number; // in seconds
  categoryBreakdown: Map<QuestionCategory, { correct: number; total: number }>;
  completedAt: number;
}

export interface UserStats {
  totalQuizzesTaken: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  averageScore: number;
  preferredDifficulty: DifficultyLevel;
  categoryPerformance: Map<QuestionCategory, number>; // category -> accuracy percentage
  recentResults: QuizResult[];
}

export interface AppState {
  currentSession: QuizSession | null;
  userStats: UserStats;
  currentView: 'home' | 'quiz' | 'results' | 'stats' | 'settings';
}
