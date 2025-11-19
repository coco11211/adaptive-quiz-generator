import React from 'react';
import { useQuizStore } from '../store/quizStore';
import './Results.css';

export const Results: React.FC = () => {
  const { currentSession, resetQuiz, setView, userStats } = useQuizStore();

  if (!currentSession || !currentSession.isComplete) {
    return (
      <div className="results-container">
        <div className="card">
          <h2>No results to display</h2>
          <button onClick={resetQuiz}>Go to Home</button>
        </div>
      </div>
    );
  }

  const timeTaken = currentSession.endTime
    ? Math.round((currentSession.endTime - currentSession.startTime) / 1000)
    : 0;

  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;
  const timeString = `${minutes}m ${seconds}s`;

  const totalQuestions = currentSession.questions.length;
  const answeredCount = currentSession.userAnswers.size;
  const correctAnswers = Array.from(currentSession.userAnswers.entries()).filter(([qId, aId]) => {
    const question = currentSession.questions.find(q => q.id === qId);
    const answer = question?.answers.find(a => a.id === aId);
    return answer?.isCorrect;
  }).length;

  const scorePercentage = currentSession.score;

  const getScoreMessage = () => {
    if (scorePercentage >= 90) return { text: 'Outstanding!', emoji: '🎉', color: '#107c10' };
    if (scorePercentage >= 80) return { text: 'Excellent!', emoji: '🌟', color: '#0078d4' };
    if (scorePercentage >= 70) return { text: 'Great Job!', emoji: '👏', color: '#0099bc' };
    if (scorePercentage >= 60) return { text: 'Good Effort!', emoji: '👍', color: '#f7630c' };
    return { text: 'Keep Practicing!', emoji: '💪', color: '#d83b01' };
  };

  const scoreMessage = getScoreMessage();

  // Calculate category breakdown
  const categoryStats = new Map();
  currentSession.questions.forEach(question => {
    if (!categoryStats.has(question.category)) {
      categoryStats.set(question.category, { total: 0, correct: 0 });
    }
    const stats = categoryStats.get(question.category);
    stats.total++;

    const userAnswerId = currentSession.userAnswers.get(question.id);
    const isCorrect = question.answers.find(a => a.id === userAnswerId)?.isCorrect;
    if (isCorrect) {
      stats.correct++;
    }
  });

  return (
    <div className="results-container fade-in">
      <div className="results-header">
        <div className="score-circle" style={{ borderColor: scoreMessage.color }}>
          <div className="score-emoji">{scoreMessage.emoji}</div>
          <div className="score-percentage">{scorePercentage}%</div>
          <div className="score-message" style={{ color: scoreMessage.color }}>
            {scoreMessage.text}
          </div>
        </div>
      </div>

      <div className="results-content">
        <div className="card stats-summary">
          <h2>Quiz Summary</h2>
          <div className="summary-grid">
            <div className="summary-item">
              <div className="summary-label">Questions</div>
              <div className="summary-value">{answeredCount} / {totalQuestions}</div>
            </div>
            <div className="summary-item">
              <div className="summary-label">Correct</div>
              <div className="summary-value correct">{correctAnswers}</div>
            </div>
            <div className="summary-item">
              <div className="summary-label">Incorrect</div>
              <div className="summary-value incorrect">{answeredCount - correctAnswers}</div>
            </div>
            <div className="summary-item">
              <div className="summary-label">Time Taken</div>
              <div className="summary-value">{timeString}</div>
            </div>
          </div>
        </div>

        {categoryStats.size > 0 && (
          <div className="card category-breakdown">
            <h3>Performance by Category</h3>
            <div className="category-list">
              {Array.from(categoryStats.entries()).map(([category, stats]) => {
                const accuracy = Math.round((stats.correct / stats.total) * 100);
                return (
                  <div key={category} className="category-item">
                    <div className="category-header">
                      <span className="category-name">{category}</span>
                      <span className="category-score">
                        {stats.correct}/{stats.total} ({accuracy}%)
                      </span>
                    </div>
                    <div className="category-bar">
                      <div
                        className="category-fill"
                        style={{
                          width: `${accuracy}%`,
                          backgroundColor: accuracy >= 70 ? 'var(--win11-success)' : accuracy >= 50 ? 'var(--win11-warning)' : 'var(--win11-error)'
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="card question-review">
          <h3>Question Review</h3>
          <div className="questions-list">
            {currentSession.questions.map((question, index) => {
              const userAnswerId = currentSession.userAnswers.get(question.id);
              const userAnswer = question.answers.find(a => a.id === userAnswerId);
              const correctAnswer = question.answers.find(a => a.isCorrect);
              const isCorrect = userAnswer?.isCorrect || false;

              return (
                <div key={question.id} className={`review-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                  <div className="review-header">
                    <span className="question-number">Question {index + 1}</span>
                    <span className={`result-badge ${isCorrect ? 'correct' : 'incorrect'}`}>
                      {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                  </div>
                  <div className="review-question">{question.question}</div>
                  {!isCorrect && (
                    <div className="review-answers">
                      <div className="your-answer">
                        Your answer: <span className="incorrect-text">{userAnswer?.text || 'Not answered'}</span>
                      </div>
                      <div className="correct-answer">
                        Correct answer: <span className="correct-text">{correctAnswer?.text}</span>
                      </div>
                    </div>
                  )}
                  {question.explanation && (
                    <div className="review-explanation">
                      <strong>Explanation:</strong> {question.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="results-actions">
          <button className="secondary" onClick={resetQuiz}>
            Back to Home
          </button>
          <button onClick={() => setView('stats')}>
            View All Stats
          </button>
          <button
            className="success"
            onClick={() => {
              resetQuiz();
              setTimeout(() => {
                const store = useQuizStore.getState();
                store.startNewQuiz(userStats.preferredDifficulty);
              }, 100);
            }}
          >
            Take Another Quiz
          </button>
        </div>
      </div>
    </div>
  );
};
