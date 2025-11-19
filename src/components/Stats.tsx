import React from 'react';
import { useQuizStore } from '../store/quizStore';
import './Stats.css';

export const Stats: React.FC = () => {
  const { userStats, setView } = useQuizStore();

  if (userStats.totalQuizzesTaken === 0) {
    return (
      <div className="stats-container fade-in">
        <div className="card empty-state">
          <div className="empty-icon">📊</div>
          <h2>No Statistics Yet</h2>
          <p>Take your first quiz to start tracking your progress!</p>
          <button onClick={() => setView('home')}>Start a Quiz</button>
        </div>
      </div>
    );
  }

  const accuracyRate = Math.round(
    (userStats.totalCorrectAnswers / userStats.totalQuestionsAnswered) * 100
  );

  return (
    <div className="stats-container fade-in">
      <div className="stats-header">
        <h1>Your Statistics</h1>
        <p className="stats-subtitle">Track your learning progress over time</p>
      </div>

      <div className="stats-content">
        <div className="stats-overview">
          <div className="card stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-number">{userStats.totalQuizzesTaken}</div>
            <div className="stat-label">Total Quizzes</div>
          </div>

          <div className="card stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-number">{userStats.totalQuestionsAnswered}</div>
            <div className="stat-label">Questions Answered</div>
          </div>

          <div className="card stat-card">
            <div className="stat-icon">✓</div>
            <div className="stat-number">{userStats.totalCorrectAnswers}</div>
            <div className="stat-label">Correct Answers</div>
          </div>

          <div className="card stat-card highlighted">
            <div className="stat-icon">🌟</div>
            <div className="stat-number">{accuracyRate}%</div>
            <div className="stat-label">Accuracy Rate</div>
          </div>
        </div>

        <div className="card performance-card">
          <h2>Performance by Category</h2>
          {userStats.categoryPerformance.size > 0 ? (
            <div className="performance-list">
              {Array.from(userStats.categoryPerformance.entries())
                .sort((a, b) => b[1] - a[1])
                .map(([category, accuracy]) => (
                  <div key={category} className="performance-item">
                    <div className="performance-header">
                      <span className="performance-category">{category}</span>
                      <span className="performance-accuracy">{accuracy}%</span>
                    </div>
                    <div className="performance-bar-container">
                      <div
                        className="performance-bar"
                        style={{
                          width: `${accuracy}%`,
                          backgroundColor:
                            accuracy >= 80
                              ? 'var(--win11-success)'
                              : accuracy >= 60
                              ? 'var(--win11-warning)'
                              : 'var(--win11-error)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <p className="no-data">No category data available yet</p>
          )}
        </div>

        <div className="card recent-results-card">
          <h2>Recent Quiz Results</h2>
          {userStats.recentResults.length > 0 ? (
            <div className="recent-results-list">
              {userStats.recentResults.map((result) => {
                const date = new Date(result.completedAt);
                const formattedDate = date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                });

                const minutes = Math.floor(result.timeTaken / 60);
                const seconds = result.timeTaken % 60;
                const timeString = `${minutes}m ${seconds}s`;

                return (
                  <div key={result.sessionId} className="result-item">
                    <div className="result-main">
                      <div className="result-score-circle" style={{
                        borderColor: result.score >= 80 ? 'var(--win11-success)' :
                                     result.score >= 60 ? 'var(--win11-warning)' :
                                     'var(--win11-error)'
                      }}>
                        {result.score}%
                      </div>
                      <div className="result-info">
                        <div className="result-date">{formattedDate}</div>
                        <div className="result-details">
                          <span className={`difficulty-pill ${result.difficulty}`}>
                            {result.difficulty.charAt(0).toUpperCase() + result.difficulty.slice(1)}
                          </span>
                          <span className="result-questions">
                            {result.correctAnswers}/{result.totalQuestions} correct
                          </span>
                          <span className="result-time">⏱ {timeString}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="no-data">No recent results available</p>
          )}
        </div>

        <div className="card recommendations-card">
          <h2>Recommendations</h2>
          <div className="recommendations-list">
            <div className="recommendation-item">
              <div className="recommendation-icon">🎓</div>
              <div className="recommendation-content">
                <h4>Suggested Difficulty</h4>
                <p>
                  Based on your performance, we recommend trying{' '}
                  <strong>
                    {userStats.preferredDifficulty.charAt(0).toUpperCase() +
                      userStats.preferredDifficulty.slice(1)}
                  </strong>{' '}
                  difficulty quizzes.
                </p>
              </div>
            </div>

            {Array.from(userStats.categoryPerformance.entries())
              .filter(([_, accuracy]) => accuracy < 60)
              .slice(0, 2)
              .map(([category, accuracy]) => (
                <div key={category} className="recommendation-item">
                  <div className="recommendation-icon">💡</div>
                  <div className="recommendation-content">
                    <h4>Focus on {category}</h4>
                    <p>
                      Your accuracy in {category} is {accuracy}%. Consider practicing more
                      questions in this category.
                    </p>
                  </div>
                </div>
              ))}

            {userStats.averageScore >= 85 && (
              <div className="recommendation-item">
                <div className="recommendation-icon">🚀</div>
                <div className="recommendation-content">
                  <h4>Challenge Yourself!</h4>
                  <p>
                    You're doing great! Try increasing the difficulty level to continue improving.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="stats-actions">
          <button className="secondary" onClick={() => setView('home')}>
            Back to Home
          </button>
          <button onClick={() => {
            setView('home');
            setTimeout(() => {
              const store = useQuizStore.getState();
              store.startNewQuiz(userStats.preferredDifficulty);
            }, 100);
          }}>
            Start New Quiz
          </button>
        </div>
      </div>
    </div>
  );
};
