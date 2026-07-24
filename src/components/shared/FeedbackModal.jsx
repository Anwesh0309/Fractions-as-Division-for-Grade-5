import React from 'react';
import { CheckCircle2, XCircle, Sparkles, ArrowRight, RefreshCw } from 'lucide-react';
import FractionDisplay from './FractionDisplay';

export default function FeedbackModal({
  isOpen,
  isCorrect,
  title,
  explanationSteps = [],
  correctAnswer,
  onClose
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className={`max-w-md w-full rounded-3xl p-6 shadow-2xl border-4 text-center transform transition-all ${
        isCorrect
          ? 'bg-gradient-to-b from-[#1a2e22] to-[#0f1d15] border-emerald-500 text-white shadow-emerald-500/30'
          : 'bg-gradient-to-b from-[#2e1a20] to-[#1c0f14] border-amber-500 text-white shadow-amber-500/30'
      }`}>
        {/* Header Icon */}
        <div className="flex justify-center mb-3">
          {isCorrect ? (
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 animate-bounce">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-400">
              <XCircle className="w-10 h-10 stroke-[2.5]" />
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className={`text-2xl font-black mb-2 ${isCorrect ? 'text-emerald-300' : 'text-amber-300'}`}>
          {title || (isCorrect ? "Spot On! Fair Share!" : "Not Quite! Let's Check!")}
        </h3>

        {/* Math Explanation Breakdown Box */}
        <div className="bg-black/40 rounded-2xl p-4 my-4 border border-white/10 text-left space-y-2">
          {explanationSteps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-2 text-sm sm:text-base font-bold text-slate-200">
              <Sparkles className="w-4 h-4 text-[#ffcf4d] shrink-0 mt-1" />
              <span>{step}</span>
            </div>
          ))}

          {correctAnswer && (
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-amber-300 uppercase font-black tracking-wider">Correct Fraction:</span>
              <span className="text-lg font-black text-white">{correctAnswer}</span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={onClose}
          className={`w-full py-3.5 px-6 rounded-2xl font-extrabold text-lg flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95 ${
            isCorrect
              ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 hover:brightness-110'
              : 'bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 hover:brightness-110'
          }`}
        >
          {isCorrect ? (
            <>
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </>
          ) : (
            <>
              <span>Try Again</span>
              <RefreshCw className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
