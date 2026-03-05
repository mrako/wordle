import Tile from './Tile';
import { TILE_STATUS, WORD_LENGTH } from '../gameLogic';

export default function Board({ guesses, currentGuess, evaluations, currentRow, shakeRow }) {
  const rows = Array(6).fill(null).map((_, rowIndex) => {
    if (rowIndex < currentRow) {
      // Submitted row
      const letters = (guesses[rowIndex] || '').split('');
      const evals = evaluations[rowIndex] || [];
      return { letters, evals, isSubmitted: true };
    } else if (rowIndex === currentRow) {
      // Current input row
      const letters = currentGuess.split('');
      const evals = Array(WORD_LENGTH).fill(TILE_STATUS.EMPTY);
      return { letters, evals, isSubmitted: false };
    } else {
      // Empty row
      return { letters: [], evals: Array(WORD_LENGTH).fill(TILE_STATUS.EMPTY), isSubmitted: false };
    }
  });

  return (
    <div className="flex flex-col gap-1 my-4">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className={`flex gap-1 ${shakeRow === rowIndex ? 'animate-shake' : ''}`}>
          {Array(WORD_LENGTH).fill(null).map((_, colIndex) => {
            const letter = row.letters[colIndex] || '';
            const status = row.isSubmitted
              ? (row.evals[colIndex] || TILE_STATUS.ABSENT)
              : (letter ? TILE_STATUS.FILLED : TILE_STATUS.EMPTY);

            return (
              <Tile
                key={colIndex}
                letter={letter}
                status={status}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
