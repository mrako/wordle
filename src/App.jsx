import { useState, useEffect, useCallback } from 'react';
import Board from './components/Board';
import Keyboard from './components/Keyboard';
import Toast from './components/Toast';
import {
  WORD_LENGTH,
  MAX_GUESSES,
  GAME_STATE,
  evaluateGuess,
  isValidWord,
  getLetterStatuses,
} from './gameLogic';
import { getRandomWord } from './words';

function App() {
  const [answer, setAnswer] = useState(() => getRandomWord());
  const [guesses, setGuesses] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameState, setGameState] = useState(GAME_STATE.PLAYING);
  const [toast, setToast] = useState('');
  const [shakeRow, setShakeRow] = useState(null);

  const currentRow = guesses.length;
  const letterStatuses = getLetterStatuses(guesses, evaluations);

  const showToast = useCallback((msg, duration = 2000) => {
    setToast(msg);
    setTimeout(() => setToast(''), duration);
  }, []);

  const triggerShake = useCallback(() => {
    setShakeRow(currentRow);
    setTimeout(() => setShakeRow(null), 600);
  }, [currentRow]);

  const submitGuess = useCallback(() => {
    if (currentGuess.length < WORD_LENGTH) {
      showToast('Not enough letters');
      triggerShake();
      return;
    }
    if (!isValidWord(currentGuess)) {
      showToast('Not in word list');
      triggerShake();
      return;
    }

    const evaluation = evaluateGuess(currentGuess, answer);
    const nextGuesses = [...guesses, currentGuess];
    const nextEvaluations = [...evaluations, evaluation];

    setGuesses(nextGuesses);
    setEvaluations(nextEvaluations);
    setCurrentGuess('');

    if (currentGuess === answer) {
      const winMessages = ['Genius!', 'Magnificent!', 'Impressive!', 'Splendid!', 'Great!', 'Phew!'];
      setTimeout(() => {
        showToast(winMessages[Math.min(currentRow, winMessages.length - 1)], 3000);
      }, 400);
      setGameState(GAME_STATE.WON);
    } else if (nextGuesses.length >= MAX_GUESSES) {
      setTimeout(() => showToast(answer, 4000), 400);
      setGameState(GAME_STATE.LOST);
    }
  }, [currentGuess, answer, guesses, evaluations, currentRow, showToast, triggerShake]);

  const handleKey = useCallback((key) => {
    if (gameState !== GAME_STATE.PLAYING) return;

    if (key === 'ENTER') {
      submitGuess();
    } else if (key === '⌫' || key === 'Backspace') {
      setCurrentGuess((g) => g.slice(0, -1));
    } else if (/^[A-Za-z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess((g) => g + key.toUpperCase());
    }
  }, [gameState, submitGuess, currentGuess]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      let key = e.key;
      if (key === 'Backspace') key = '⌫';
      if (key === 'Enter') key = 'ENTER';
      handleKey(key);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKey]);

  const handleNewGame = () => {
    setAnswer(getRandomWord());
    setGuesses([]);
    setEvaluations([]);
    setCurrentGuess('');
    setGameState(GAME_STATE.PLAYING);
    setToast('');
    setShakeRow(null);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-center">
        <h1 className="text-2xl font-bold tracking-widest uppercase text-gray-900 dark:text-white">
          Wordle
        </h1>
      </header>

      <Toast message={toast} />

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-between py-4 px-4 max-w-lg mx-auto w-full">
        <Board
          guesses={guesses}
          currentGuess={currentGuess}
          evaluations={evaluations}
          currentRow={currentRow}
          shakeRow={shakeRow}
        />

        <div className="flex flex-col items-center gap-4 w-full">
          {gameState !== GAME_STATE.PLAYING && (
            <button
              onClick={handleNewGame}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded uppercase tracking-wider transition-colors"
            >
              New Game
            </button>
          )}
          <Keyboard onKey={handleKey} letterStatuses={letterStatuses} />
        </div>
      </main>
    </div>
  );
}

export default App;
