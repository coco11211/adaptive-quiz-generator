import React, { useState } from 'react';
import { useQuizStore } from '../store/quizStore';
import { DifficultyLevel } from '../types';
import './Home.css';

export const Home: React.FC = () => {
  const { startNewQuiz, setView, userStats } = useQuizStore();
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('medium');
  const [questionCount, setQuestionCount] = useState(10);

  const handleStart = () => {
    startNewQuiz(selectedDifficulty, questionCount);
  };

  const suggestedDifficulty = userStats.totalQuizzesTaken > 0
    ? userStats.preferredDifficulty
    : 'medium';

  return (
    <div className="home-container fade-in">
      <div className="home-header">
        <h1>Adaptive Quiz Generator</h1>
        <p className="subtitle">Challenge yourself with intelligently adapting questions</p>
      </div>

      <div className="home-content">
        <div className="card main-card">
          <h2>Start a New Quiz</h2>

          <div className="quiz-options">
            <div className="option-group">
              <label htmlFor="difficulty">Difficulty Level</label>
              <select
                id="difficulty"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value as DifficultyLevel)}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
              {userStats.totalQuizzesTaken > 0 && (
                <span className="suggestion">
                  Suggested: {suggestedDifficulty.charAt(0).toUpperCase() + suggestedDifficulty.slice(1)}
                </span>
              )}
            </div>

            <div className="option-group">
              <label htmlFor="count">Number of Questions</label>
              <select
                id="count"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
              >
                <option value={5}>5 Questions</option>
                <option value={10}>10 Questions</option>
                <option value={15}>15 Questions</option>
                <option value={20}>20 Questions</option>
              </select>
            </div>
          </div>

          <button className="start-button" onClick={handleStart}>
            Start Quiz
          </button>
        </div>

        {userStats.totalQuizzesTaken > 0 && (
          <div className="stats-overview">
            <div className="card stats-card">
              <h3>Your Stats</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-value">{userStats.totalQuizzesTaken}</div>
                  <div className="stat-label">Quizzes Taken</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">{userStats.averageScore}%</div>
                  <div className="stat-label">Average Score</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">{userStats.totalCorrectAnswers}</div>
                  <div className="stat-label">Correct Answers</div>
                </div>
              </div>
              <button className="secondary" onClick={() => setView('stats')}>
                View Detailed Stats
              </button>
            </div>
          </div>
        )}

        <div className="features-section">
          <h3>Features</h3>
          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon">🎯</div>
              <h4>Adaptive Difficulty</h4>
              <p>Questions adjust based on your performance in real-time</p>
            </div>
            <div className="feature-card card">
              <div className="feature-icon">📊</div>
              <h4>Track Progress</h4>
              <p>Detailed statistics and performance analytics</p>
            </div>
            <div className="feature-card card">
              <div className="feature-icon">🎓</div>
              <h4>Multiple Categories</h4>
              <p>Questions from various subjects including science, math, and more</p>
            </div>
            <div className="feature-card card">
              <div className="feature-icon">💡</div>
              <h4>Learn as You Go</h4>
              <p>Detailed explanations for every question</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
