import { TILE_STATUS } from '../gameLogic';

const tileStyles = {
  [TILE_STATUS.EMPTY]: 'border-2 border-[#FF88BA] bg-white dark:bg-gray-900 text-gray-900 dark:text-white',
  [TILE_STATUS.FILLED]: 'border-2 border-[#FF3E9B] bg-white dark:bg-gray-900 text-gray-900 dark:text-white',
  [TILE_STATUS.CORRECT]: 'border-2 border-[#3A8B95] bg-[#3A8B95] text-white',
  [TILE_STATUS.PRESENT]: 'border-2 border-[#FF3E9B] bg-[#FF3E9B] text-white',
  [TILE_STATUS.ABSENT]: 'border-2 border-gray-400 bg-gray-400 dark:bg-gray-500 dark:border-gray-500 text-white',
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
