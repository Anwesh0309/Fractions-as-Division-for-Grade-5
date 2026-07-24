import React from 'react';
import FractionDisplay from '../shared/FractionDisplay';
import { Check, X } from 'lucide-react';

export default function AnswerTile({ option, isSelected, isAnswered, onClick }) {
  let stateStyle = "glass-card-interactive border-white/20 text-white hover:border-amber-400";

  if (isAnswered) {
    if (option.isCorrect) {
      stateStyle = "bg-emerald-500/30 border-2 border-emerald-400 text-emerald-200 shadow-glow-emerald scale-[1.02]";
    } else if (isSelected) {
      stateStyle = "bg-rose-500/30 border-2 border-rose-500 text-rose-200 shadow-glow-rose";
    } else {
      stateStyle = "bg-white/5 border-white/5 text-white/40 opacity-50";
    }
  }

  // Parse text for fraction display vs plain string
  const renderContent = () => {
    const text = option.text;
    if (text.includes('/')) {
      const parts = text.split(' ');
      if (parts.length === 2) {
        // Mixed number e.g. "1 3/4"
        const whole = parseInt(parts[0]);
        const [num, den] = parts[1].split('/').map(Number);
        return <FractionDisplay whole={whole} numerator={num} denominator={den} size="md" colorClass="text-current" />;
      } else {
        // Simple fraction e.g. "7/4"
        const [num, den] = text.split('/').map(Number);
        return <FractionDisplay numerator={num} denominator={den} size="md" colorClass="text-current" />;
      }
    }
    return <span className="text-xl sm:text-2xl font-black">{text}</span>;
  };

  return (
    <button
      onClick={onClick}
      disabled={isAnswered}
      className={`w-full h-24 sm:h-28 rounded-2xl p-4 flex items-center justify-between border-2 transition-all duration-200 shadow-md ${stateStyle}`}
    >
      <div className="flex-1 flex justify-center items-center">
        {renderContent()}
      </div>

      {isAnswered && (
        <div className="shrink-0 ml-2">
          {option.isCorrect ? (
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center">
              <Check className="w-5 h-5 stroke-[3]" />
            </div>
          ) : isSelected ? (
            <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center">
              <X className="w-5 h-5 stroke-[3]" />
            </div>
          ) : null}
        </div>
      )}
    </button>
  );
}
