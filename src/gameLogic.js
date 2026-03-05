import { VALID_GUESSES } from './words';

export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export const TILE_STATUS = {
  EMPTY: 'empty',
  FILLED: 'filled',
  CORRECT: 'correct',
  PRESENT: 'present',
  ABSENT: 'absent',
};

export const GAME_STATE = {
  PLAYING: 'playing',
  WON: 'won',
  LOST: 'lost',
};

export function evaluateGuess(guess, answer) {
  const result = Array(WORD_LENGTH).fill(TILE_STATUS.ABSENT);
  const answerLetters = answer.split('');
  const guessLetters = guess.split('');

  // First pass: mark correct positions
  guessLetters.forEach((letter, i) => {
    if (letter === answerLetters[i]) {
      result[i] = TILE_STATUS.CORRECT;
      answerLetters[i] = null;
      guessLetters[i] = null;
    }
  });

  // Second pass: mark present letters
  guessLetters.forEach((letter, i) => {
    if (letter === null) return;
    const idx = answerLetters.indexOf(letter);
    if (idx !== -1) {
      result[i] = TILE_STATUS.PRESENT;
      answerLetters[idx] = null;
    }
  });

  return result;
}

export function isValidWord(word) {
  return VALID_GUESSES.has(word.toLowerCase());
}

export function getLetterStatuses(guesses, answers) {
  const statuses = {};
  const priority = {
    [TILE_STATUS.CORRECT]: 3,
    [TILE_STATUS.PRESENT]: 2,
    [TILE_STATUS.ABSENT]: 1,
  };

  guesses.forEach((guess, i) => {
    if (!answers[i]) return;
    answers[i].forEach((status, j) => {
      const letter = guess[j];
      const current = statuses[letter];
      if (!current || priority[status] > priority[current]) {
        statuses[letter] = status;
      }
    });
  });

  return statuses;
}
