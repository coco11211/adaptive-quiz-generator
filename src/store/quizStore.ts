import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  AppState,
  QuizSession,
  Question,
  DifficultyLevel,
  QuizResult,
  UserStats,
  QuestionCategory
} from '../types';
import { getRandomQuestions, questionBank, getQuestionsByDifficulty } from '../data/questionBank';

interface QuizStore extends AppState {
  // Actions
  startNewQuiz: (difficulty: DifficultyLevel, questionCount?: number) => void;
  answerQuestion: (questionId: string, answerId: string) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  finishQuiz: () => void;
  setView: (view: AppState['currentView']) => void;
  resetQuiz: () => void;

  // Adaptive logic
  getAdaptiveDifficulty: () => DifficultyLevel;
  adjustDifficultyBasedOnPerformance: () => void;
}

const initialUserStats: UserStats = {
  totalQuizzesTaken: 0,
  totalQuestionsAnswered: 0,
  totalCorrectAnswers: 0,
  averageScore: 0,
  preferredDifficulty: 'medium',
  categoryPerformance: new Map(),
  recentResults: []
};

export const useQuizStore = create<QuizStore>()(
  persist(
    (set, get) => ({
      currentSession: null,
      userStats: initialUserStats,
      currentView: 'home',

      setView: (view) => set({ currentView: view }),

      startNewQuiz: (difficulty, questionCount = 10) => {
        const questions = getRandomQuestions(questionCount, difficulty);

        const newSession: QuizSession = {
          id: `quiz-${Date.now()}`,
          startTime: Date.now(),
          currentQuestionIndex: 0,
          questions,
          userAnswers: new Map(),
          score: 0,
          isComplete: false
        };

        set({
          currentSession: newSession,
          currentView: 'quiz'
        });
      },

      answerQuestion: (questionId, answerId) => {
        const { currentSession } = get();
        if (!currentSession) return;

        const question = currentSession.questions.find(q => q.id === questionId);
        if (!question) return;

        const isCorrect = question.answers.find(a => a.id === answerId)?.isCorrect || false;

        const newAnswers = new Map(currentSession.userAnswers);
        newAnswers.set(questionId, answerId);

        const correctAnswers = Array.from(newAnswers.entries()).filter(([qId, aId]) => {
          const q = currentSession.questions.find(question => question.id === qId);
          const answer = q?.answers.find(a => a.id === aId);
          return answer?.isCorrect;
        }).length;

        const score = Math.round((correctAnswers / currentSession.questions.length) * 100);

        set({
          currentSession: {
            ...currentSession,
            userAnswers: newAnswers,
            score
          }
        });

        // Adjust difficulty adaptively after every 3 questions
        if (newAnswers.size % 3 === 0 && newAnswers.size < currentSession.questions.length) {
          get().adjustDifficultyBasedOnPerformance();
        }
      },

      nextQuestion: () => {
        const { currentSession } = get();
        if (!currentSession) return;

        const nextIndex = Math.min(
          currentSession.currentQuestionIndex + 1,
          currentSession.questions.length - 1
        );

        set({
          currentSession: {
            ...currentSession,
            currentQuestionIndex: nextIndex
          }
        });
      },

      previousQuestion: () => {
        const { currentSession } = get();
        if (!currentSession) return;

        const prevIndex = Math.max(currentSession.currentQuestionIndex - 1, 0);

        set({
          currentSession: {
            ...currentSession,
            currentQuestionIndex: prevIndex
          }
        });
      },

      finishQuiz: () => {
        const { currentSession, userStats } = get();
        if (!currentSession) return;

        const endTime = Date.now();
        const timeTaken = Math.round((endTime - currentSession.startTime) / 1000); // in seconds

        const correctAnswers = Array.from(currentSession.userAnswers.entries()).filter(([qId, aId]) => {
          const question = currentSession.questions.find(q => q.id === qId);
          const answer = question?.answers.find(a => a.id === aId);
          return answer?.isCorrect;
        }).length;

        // Calculate category breakdown
        const categoryBreakdown = new Map<QuestionCategory, { correct: number; total: number }>();
        currentSession.questions.forEach(question => {
          const current = categoryBreakdown.get(question.category) || { correct: 0, total: 0 };
          const userAnswerId = currentSession.userAnswers.get(question.id);
          const isCorrect = question.answers.find(a => a.id === userAnswerId)?.isCorrect || false;

          categoryBreakdown.set(question.category, {
            correct: current.correct + (isCorrect ? 1 : 0),
            total: current.total + 1
          });
        });

        const result: QuizResult = {
          sessionId: currentSession.id,
          totalQuestions: currentSession.questions.length,
          correctAnswers,
          score: currentSession.score,
          difficulty: currentSession.questions[0]?.difficulty || 'medium',
          timeTaken,
          categoryBreakdown,
          completedAt: endTime
        };

        // Update user stats
        const newTotalQuizzes = userStats.totalQuizzesTaken + 1;
        const newTotalQuestions = userStats.totalQuestionsAnswered + currentSession.questions.length;
        const newTotalCorrect = userStats.totalCorrectAnswers + correctAnswers;
        const newAverageScore = Math.round((newTotalCorrect / newTotalQuestions) * 100);

        // Update category performance
        const newCategoryPerformance = new Map(userStats.categoryPerformance);
        categoryBreakdown.forEach((stats, category) => {
          const accuracy = (stats.correct / stats.total) * 100;
          const currentAvg = newCategoryPerformance.get(category) || 0;
          const newAvg = (currentAvg + accuracy) / 2; // Simple average
          newCategoryPerformance.set(category, Math.round(newAvg));
        });

        const recentResults = [result, ...userStats.recentResults].slice(0, 10);

        set({
          currentSession: {
            ...currentSession,
            endTime,
            isComplete: true
          },
          userStats: {
            ...userStats,
            totalQuizzesTaken: newTotalQuizzes,
            totalQuestionsAnswered: newTotalQuestions,
            totalCorrectAnswers: newTotalCorrect,
            averageScore: newAverageScore,
            categoryPerformance: newCategoryPerformance,
            recentResults,
            preferredDifficulty: get().getAdaptiveDifficulty()
          },
          currentView: 'results'
        });
      },

      getAdaptiveDifficulty: (): DifficultyLevel => {
        const { userStats } = get();

        if (userStats.totalQuizzesTaken === 0) {
          return 'medium';
        }

        const avgScore = userStats.averageScore;

        if (avgScore >= 80) return 'hard';
        if (avgScore >= 60) return 'medium';
        return 'easy';
      },

      adjustDifficultyBasedOnPerformance: () => {
        const { currentSession } = get();
        if (!currentSession) return;

        const answeredQuestions = Array.from(currentSession.userAnswers.entries());
        if (answeredQuestions.length < 3) return;

        const recentAnswers = answeredQuestions.slice(-3);
        const recentCorrect = recentAnswers.filter(([qId, aId]) => {
          const question = currentSession.questions.find(q => q.id === qId);
          const answer = question?.answers.find(a => a.id === aId);
          return answer?.isCorrect;
        }).length;

        const recentAccuracy = (recentCorrect / 3) * 100;

        let newDifficulty: DifficultyLevel = currentSession.questions[0]?.difficulty || 'medium';

        if (recentAccuracy >= 80 && newDifficulty !== 'hard') {
          newDifficulty = newDifficulty === 'easy' ? 'medium' : 'hard';
        } else if (recentAccuracy < 40 && newDifficulty !== 'easy') {
          newDifficulty = newDifficulty === 'hard' ? 'medium' : 'easy';
        }

        // Add new questions with adjusted difficulty
        const remainingCount = currentSession.questions.length - currentSession.currentQuestionIndex - 1;
        if (remainingCount > 0 && newDifficulty !== currentSession.questions[0]?.difficulty) {
          const newQuestions = getQuestionsByDifficulty(newDifficulty)
            .filter(q => !currentSession.questions.some(existing => existing.id === q.id))
            .sort(() => Math.random() - 0.5)
            .slice(0, remainingCount);

          if (newQuestions.length > 0) {
            const updatedQuestions = [
              ...currentSession.questions.slice(0, currentSession.currentQuestionIndex + 1),
              ...newQuestions.slice(0, remainingCount)
            ];

            set({
              currentSession: {
                ...currentSession,
                questions: updatedQuestions
              }
            });
          }
        }
      },

      resetQuiz: () => {
        set({
          currentSession: null,
          currentView: 'home'
        });
      }
    }),
    {
      name: 'quiz-storage',
      partialize: (state) => ({
        userStats: state.userStats
      }),
      // Custom serializer to handle Map objects
      serialize: (state) => {
        const serialized = {
          state: {
            ...state.state,
            userStats: {
              ...state.state.userStats,
              categoryPerformance: Array.from(state.state.userStats.categoryPerformance.entries()),
              recentResults: state.state.userStats.recentResults.map(r => ({
                ...r,
                categoryBreakdown: Array.from(r.categoryBreakdown.entries())
              }))
            }
          }
        };
        return JSON.stringify(serialized);
      },
      deserialize: (str) => {
        const parsed = JSON.parse(str);
        return {
          state: {
            ...parsed.state,
            userStats: {
              ...parsed.state.userStats,
              categoryPerformance: new Map(parsed.state.userStats.categoryPerformance),
              recentResults: parsed.state.userStats.recentResults.map((r: any) => ({
                ...r,
                categoryBreakdown: new Map(r.categoryBreakdown)
              }))
            }
          }
        };
      }
    }
  )
);
