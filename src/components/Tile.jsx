import { TILE_STATUS } from '../gameLogic';

const tileStyles = {
  [TILE_STATUS.EMPTY]: 'border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white',
  [TILE_STATUS.FILLED]: 'border-2 border-gray-500 dark:border-gray-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-white',
  [TILE_STATUS.CORRECT]: 'border-2 border-green-600 bg-green-600 text-white',
  [TILE_STATUS.PRESENT]: 'border-2 border-yellow-500 bg-yellow-500 text-white',
  [TILE_STATUS.ABSENT]: 'border-2 border-gray-500 bg-gray-500 dark:bg-gray-600 text-white',
};

export default function Tile({ letter, status, animate, animateShake }) {
  const flipClass = status !== TILE_STATUS.EMPTY && status !== TILE_STATUS.FILLED
    ? 'animate-flip'
    : '';

  const bounceClass = animate ? 'animate-bounce-tile' : '';
  const shakeClass = animateShake ? 'animate-shake' : '';

  return (
    <div
      className={`
        w-14 h-14 flex items-center justify-center
        text-2xl font-bold uppercase select-none
        transition-transform
        ${tileStyles[status]}
        ${flipClass}
        ${bounceClass}
        ${shakeClass}
      `}
    >
      {letter}
    </div>
  );
}
