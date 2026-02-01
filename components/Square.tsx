import React from 'react';
import { Player } from '../types';

interface SquareProps {
  value: Player;
  onClick: () => void;
  isWinningSquare: boolean;
  disabled: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinningSquare, disabled }) => {
  const baseClasses = "h-24 w-24 sm:h-32 sm:w-32 bg-slate-800 rounded-xl border-2 flex items-center justify-center text-4xl sm:text-6xl font-bold transition-all duration-200 shadow-lg";
  
  const stateClasses = isWinningSquare
    ? "border-green-500 bg-green-900/20 text-green-400 scale-105 shadow-green-500/20"
    : disabled
      ? "border-slate-700 text-slate-500 cursor-not-allowed"
      : "border-slate-700 hover:border-blue-500 hover:shadow-blue-500/20 hover:-translate-y-1 cursor-pointer active:scale-95";

  const textClass = value === 'X' ? 'text-blue-400' : 'text-rose-400';
  const winningTextClass = isWinningSquare ? 'text-green-400' : textClass;

  return (
    <button
      className={`${baseClasses} ${stateClasses}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={value ? `Square occupied by ${value}` : "Empty square"}
    >
      <span className={`transform transition-transform duration-300 ${value ? 'scale-100 opacity-100' : 'scale-0 opacity-0'} ${winningTextClass}`}>
        {value}
      </span>
    </button>
  );
};

export default Square;
