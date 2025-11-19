import React, { useState, useEffect } from 'react';
import { useQuizStore } from '../store/quizStore';
import './Quiz.css';

export const Quiz: React.FC = () => {
  const {
    currentSession,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    finishQuiz,
    resetQuiz
  } = useQuizStore();

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    if (currentSession) {
      const currentQuestionId = currentSession.questions[currentSession.currentQuestionIndex]?.id;
      const existingAnswer = currentSession.userAnswers.get(currentQuestionId);
      setSelectedAnswer(existingAnswer || null);
      setShowExplanation(!!existingAnswer);
    }
  }, [currentSession?.currentQuestionIndex]);

  if (!currentSession) {
    return (
      <div className="quiz-container">
        <div className="card">
          <h2>No active quiz session</h2>
          <button onClick={resetQuiz}>Go to Home</button>
        </div>
      </div>
    );
  }

  const currentQuestion = currentSession.questions[currentSession.currentQuestionIndex];
  const isLastQuestion = currentSession.currentQuestionIndex === currentSession.questions.length - 1;
  const isFirstQuestion = currentSession.currentQuestionIndex === 0;
  const hasAnswered = currentSession.userAnswers.has(currentQuestion.id);
  const progress = ((currentSession.currentQuestionIndex + 1) / currentSession.questions.length) * 100;

  const handleAnswerSelect = (answerId: string) => {
    setSelectedAnswer(answerId);
    answerQuestion(currentQuestion.id, answerId);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      finishQuiz();
    } else {
      nextQuestion();
      setShowExplanation(false);
    }
  };

  const handlePrevious = () => {
    previousQuestion();
    setShowExplanation(true);
  };

  const getAnswerClass = (answerId: string) => {
    if (!hasAnswered) return '';

    const answer = currentQuestion.answers.find(a => a.id === answerId);
    const isSelected = selectedAnswer === answerId;

    if (answer?.isCorrect) {
      return 'correct';
    }
    if (isSelected && !answer?.isCorrect) {
      return 'incorrect';
    }
    return '';
  };

  return (
    <div className="quiz-container fade-in">
      <div className="quiz-header">
        <div className="quiz-info">
          <h2>Question {currentSession.currentQuestionIndex + 1} of {currentSession.questions.length}</h2>
          <div className="quiz-meta">
            <span className="category-badge">{currentQuestion.category}</span>
            <span className={`difficulty-badge ${currentQuestion.difficulty}`}>
              {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
            </span>
          </div>
        </div>
        <div className="score-display">
          Score: <strong>{currentSession.score}%</strong>
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="quiz-content">
        <div className="card question-card">
          <h3 className="question-text">{currentQuestion.question}</h3>

          <div className="answers-list">
            {currentQuestion.answers.map((answer) => (
              <button
                key={answer.id}
                className={`answer-option ${getAnswerClass(answer.id)} ${
                  selectedAnswer === answer.id ? 'selected' : ''
                }`}
                onClick={() => !hasAnswered && handleAnswerSelect(answer.id)}
                disabled={hasAnswered}
              >
                <span className="answer-text">{answer.text}</span>
                {hasAnswered && answer.isCorrect && (
                  <span className="check-icon">✓</span>
                )}
                {hasAnswered && selectedAnswer === answer.id && !answer.isCorrect && (
                  <span className="cross-icon">✗</span>
                )}
              </button>
            ))}
          </div>

          {showExplanation && currentQuestion.explanation && (
            <div className="explanation-box">
              <h4>Explanation</h4>
              <p>{currentQuestion.explanation}</p>
            </div>
          )}
        </div>

        <div className="quiz-controls">
          <button
            className="secondary"
            onClick={handlePrevious}
            disabled={isFirstQuestion}
          >
            ← Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!hasAnswered}
            className={isLastQuestion ? 'success' : ''}
          >
            {isLastQuestion ? 'Finish Quiz' : 'Next →'}
          </button>
        </div>

        <div className="quiz-actions">
          <button className="secondary" onClick={resetQuiz}>
            Exit Quiz
          </button>
        </div>
      </div>
    </div>
  );
};
