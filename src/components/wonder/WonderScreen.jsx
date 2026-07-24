import React, { useState, useEffect } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { wonderHooks } from '../../data/wonderBank';
import MascotBubble from '../shared/MascotBubble';
import FractionDisplay from '../shared/FractionDisplay';
import { Sparkles, HelpCircle, ArrowRight, RefreshCw } from 'lucide-react';

export default function WonderScreen() {
  const { setCurrentPhase, completePhase } = useJourney();
  const [hookIndex, setHookIndex] = useState(0);
  const currentHook = wonderHooks[hookIndex] || wonderHooks[0];

  const handleNextHook = () => {
    setHookIndex((prev) => (prev + 1) % wonderHooks.length);
  };

  const handleInvestigate = () => {
    completePhase('wonder');
    setCurrentPhase('story');
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-4xl mx-auto w-full h-full overflow-hidden select-none">
      {/* Mascot Speech Bubble */}
      <MascotBubble text={currentHook.mascotQuote} />

      {/* Central Wonder Question Card */}
      <div className="w-full flex-1 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between border-2 border-amber-500/40 shadow-glow-gold relative overflow-hidden my-2">
        {/* Background Decorative Glow */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />
        
        {/* Header Icon */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] flex items-center justify-center shadow-glow-gold">
            <HelpCircle className="w-10 h-10 text-slate-950 stroke-[2.5]" />
          </div>
          <button
            onClick={handleNextHook}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 transition-all active:scale-95"
            title="Try another scenario"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        {/* Question Text */}
        <div className="text-center my-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight tracking-wide mb-3">
            "{currentHook.scenarioText}"
          </h2>
          <p className="text-base sm:text-lg italic text-amber-200/90 font-semibold">
            "{currentHook.subPrompt}"
          </p>
        </div>

        {/* Visual Division Preview Box */}
        <div className="bg-black/40 rounded-2xl px-6 py-3 border border-white/15 flex items-center justify-center gap-4 my-2">
          <span className="text-2xl sm:text-3xl font-black text-amber-400">
            {currentHook.divisionSentence}
          </span>
          <span className="text-xl font-bold text-white/60">=</span>
          <FractionDisplay
            numerator={parseInt(currentHook.fractionResult.split('/')[0]) || 4}
            denominator={parseInt(currentHook.fractionResult.split('/')[0] ? currentHook.fractionResult.split('/')[1] : 3)}
            size="lg"
            colorClass="text-[#ffcf4d]"
          />
        </div>

        {/* Gold Hint Chip */}
        <div className="px-5 py-2 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/30 to-amber-500/20 border border-amber-400/50 shadow-sm text-center">
          <span className="text-sm sm:text-base font-black text-[#ffcf4d]">
            {currentHook.hintChip}
          </span>
        </div>

        {/* Investigate CTA */}
        <button
          onClick={handleInvestigate}
          className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black text-xl shadow-glow-gold hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 mt-4"
        >
          <span>🔍 Let's Investigate!</span>
          <ArrowRight className="w-6 h-6 stroke-[3]" />
        </button>
      </div>
    </div>
  );
}
