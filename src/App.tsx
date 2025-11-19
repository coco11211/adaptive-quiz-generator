import React from 'react';
import { useQuizStore } from './store/quizStore';
import { Home } from './components/Home';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { Stats } from './components/Stats';
import './App.css';

function App() {
  const { currentView, setView } = useQuizStore();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo" onClick={() => setView('home')}>
            <span className="logo-icon">🎯</span>
            <span className="logo-text">Adaptive Quiz Generator</span>
          </div>
          <nav className="nav-menu">
            <button
              className={`nav-button ${currentView === 'home' ? 'active' : ''}`}
              onClick={() => setView('home')}
            >
              Home
            </button>
            <button
              className={`nav-button ${currentView === 'stats' ? 'active' : ''}`}
              onClick={() => setView('stats')}
            >
              Statistics
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {currentView === 'home' && <Home />}
        {currentView === 'quiz' && <Quiz />}
        {currentView === 'results' && <Results />}
        {currentView === 'stats' && <Stats />}
      </main>

      <footer className="app-footer">
        <p>© 2024 Adaptive Quiz Generator | Built for Windows 11</p>
      </footer>
    </div>
  );
}

export default App;
