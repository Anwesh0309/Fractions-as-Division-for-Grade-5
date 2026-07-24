import React, { useEffect } from 'react';
import { speakText, stopAudio } from '../../utils/audio';

export default function FeedbackModal({
  isOpen,
  isCorrect,
  title,
  explanationSteps = [],
  correctAnswer,
  onClose,
  autoCloseMs = 3000
}) {
  useEffect(() => {
    if (isOpen) {
      stopAudio();
      const popupText = isCorrect ? "That's Right! Keep it up!" : "Not Quite! Let's try again";
      speakText(popupText);

      if (autoCloseMs) {
        const timer = setTimeout(() => {
          if (onClose) onClose();
        }, autoCloseMs);
        return () => clearTimeout(timer);
      }
    }
  }, [isOpen, isCorrect, autoCloseMs, onClose]);

  if (!isOpen) return null;

  const displayTitle = isCorrect ? "That's Right! Keep it up! 🎉" : "Not Quite! Let's try again 🥺";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in select-none">
      <div 
        onClick={onClose}
        className={`max-w-sm w-full rounded-3xl p-6 shadow-2xl border-4 text-center transform transition-all cursor-pointer ${
          isCorrect
            ? 'bg-[#38a169] border-emerald-400 text-white shadow-emerald-500/50'
            : 'bg-[#e53e3e] border-rose-400 text-white shadow-rose-500/50'
        }`}
      >
        {/* Top Centered Icon */}
        <div className="flex justify-center mb-3">
          {isCorrect ? (
            <div className="text-5xl animate-bounce">
              🎉
            </div>
          ) : (
            <div className="text-5xl animate-pulse">
              🥺
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-black mb-2 text-white drop-shadow-md">
          {displayTitle}
        </h3>

        {/* Explanation Text */}
        <div className="text-sm font-bold text-white/90 my-3 leading-relaxed space-y-1">
          {explanationSteps.map((step, idx) => (
            <p key={idx}>{step}</p>
          ))}

          {correctAnswer && (
            <p className="mt-2 text-yellow-200 font-extrabold text-base">
              Answer: {correctAnswer}
            </p>
          )}
        </div>

        <p className="text-[10px] text-white/60 uppercase font-black tracking-widest mt-4">
          Auto-switching...
        </p>
      </div>
    </div>
  );
}
