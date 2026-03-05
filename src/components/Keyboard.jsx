import { TILE_STATUS } from '../gameLogic';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫'],
];

const keyStyles = {
  [TILE_STATUS.CORRECT]: 'bg-[#3A8B95] text-white border-[#3A8B95]',
  [TILE_STATUS.PRESENT]: 'bg-[#FF3E9B] text-white border-[#FF3E9B]',
  [TILE_STATUS.ABSENT]: 'bg-gray-400 text-white border-gray-400 dark:bg-gray-500 dark:border-gray-500',
  default: 'bg-[#FF88BA]/30 dark:bg-[#FF88BA]/20 text-gray-900 dark:text-white border-[#FF88BA]/30 dark:border-[#FF88BA]/20',
};

export default function Keyboard({ onKey, letterStatuses }) {
  return (
    <div className="flex flex-col items-center gap-1 w-full max-w-md">
      {KEYBOARD_ROWS.map((row, i) => (
        <div key={i} className="flex gap-1">
          {row.map((key) => {
            const status = letterStatuses[key] || null;
            const style = status ? keyStyles[status] : keyStyles.default;
            const isWide = key === 'ENTER' || key === '⌫';

            return (
              <button
                key={key}
                onClick={() => onKey(key)}
                className={`
                  ${isWide ? 'px-3 min-w-[4rem]' : 'w-9'}
                  h-14 rounded font-bold text-sm uppercase
                  border transition-colors cursor-pointer
                  select-none active:opacity-70
                  ${style}
                `}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
