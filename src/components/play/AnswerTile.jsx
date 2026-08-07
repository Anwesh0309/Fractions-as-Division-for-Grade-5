import React from 'react';
import FractionDisplay from '../shared/FractionDisplay';

export default function AnswerTile({ option, isSelected, isAnswered, onClick }) {
  let stateStyle = "bg-[#2a1b54]/80 border-white/15 text-white hover:border-[#facc15] hover:bg-[#342266]";

  if (isAnswered) {
    if (option.isCorrect) {
      stateStyle = "bg-[#38a169] border-2 border-emerald-400 text-white shadow-glow-emerald scale-[1.02]";
    } else if (isSelected) {
      stateStyle = "bg-[#e53e3e] border-2 border-rose-400 text-white shadow-glow-rose";
    } else {
      stateStyle = "bg-white/5 border-white/5 text-white/30 opacity-40";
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
        return <FractionDisplay whole={whole} numerator={num} denominator={den} size="lg" colorClass="text-current" />;
      } else {
        // Simple fraction e.g. "7/4"
        const [num, den] = text.split('/').map(Number);
        return <FractionDisplay numerator={num} denominator={den} size="lg" colorClass="text-current" />;
      }
    }
    return <span className="text-2xl sm:text-3xl font-black">{text}</span>;
  };

  return (
    <button
      onClick={onClick}
      disabled={isAnswered}
      className={`w-full h-16 sm:h-20 rounded-2xl p-4 flex items-center justify-center border-2 transition-all duration-200 shadow-md font-black ${stateStyle}`}
    >
      {renderContent()}
    </button>
  );
}
