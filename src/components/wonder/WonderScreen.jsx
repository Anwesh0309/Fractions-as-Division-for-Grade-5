import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { wonderHooks } from '../../data/wonderBank';
import { Sparkles, RefreshCw } from 'lucide-react';
import { speakText } from '../../utils/audio';

export default function WonderScreen() {
  const { setCurrentPhase, completePhase } = useJourney();
  const [hookIndex, setHookIndex] = useState(0);
  const currentHook = wonderHooks[hookIndex] || wonderHooks[0];

  const handleNextHook = () => {
    const nextIdx = (hookIndex + 1) % wonderHooks.length;
    setHookIndex(nextIdx);
    speakText(wonderHooks[nextIdx].scenarioText);
  };

  const handleInvestigate = () => {
    completePhase('wonder');
    setCurrentPhase('story');
  };

  const handleMascotTap = () => {
    speakText("Hmm... I wonder...");
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-2 max-w-4xl mx-auto w-full h-full overflow-hidden select-none z-10">
      {/* 1. Top Glowing Big Question Mark Circle */}
      <div className="relative flex items-center justify-center mb-2">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-[#6366f1] to-[#818cf8] flex items-center justify-center shadow-glow-purple border-4 border-white/20">
          <span className="text-4xl sm:text-5xl font-black text-white drop-shadow-md">?</span>
        </div>
      </div>

      {/* 2. Mascot Avatar & Speech Bubble */}
      <div
        onClick={handleMascotTap}
        className="flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform mb-3"
      >
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] p-0.5 shadow-glow-gold z-10">
          <div className="w-full h-full rounded-full bg-[#2b1a4a] flex items-center justify-center text-2xl border border-white/20">
            🦁
          </div>
        </div>

        {/* Small White Speech Bubble */}
        <div className="bg-white text-slate-900 px-4 py-1.5 rounded-full font-black text-xs sm:text-sm shadow-xl border-2 border-amber-400 -mt-2 z-20 flex items-center gap-1">
          <span>Hmm... I wonder...</span>
          <span>🧐</span>
        </div>
      </div>

      {/* 3. Central Wonder Question Card Box */}
      <div className="w-full max-w-xl glass-panel bg-[#231745]/90 border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between text-center shadow-2xl relative my-2">
        {/* Next Scenario Refresh Button */}
        <button
          onClick={handleNextHook}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 transition-all active:scale-95"
          title="Try another scenario"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        {/* Top Topic Icon */}
        <div className="text-4xl mb-2">🧺</div>

        {/* Question Text */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-snug tracking-wide">
          "{currentHook.scenarioText}"
        </h2>

        {/* Sub-prompt italic text */}
        <p className="text-xs sm:text-sm font-semibold text-slate-300 italic mt-2">
          "{currentHook.subPrompt}"
        </p>

        {/* Division Hint Pill */}
        <div className="mt-4 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black">
          {currentHook.hintChip}
        </div>
      </div>

      {/* 4. Primary CTA Discover Button */}
      <button
        onClick={handleInvestigate}
        className="mt-4 py-3.5 px-8 rounded-full bg-gradient-to-r from-[#818cf8] via-[#6366f1] to-[#a855f7] text-white font-black text-base sm:text-lg shadow-glow-purple hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
      >
        <Sparkles className="w-5 h-5 text-amber-300" />
        <span>Let's Discover!</span>
        <Sparkles className="w-5 h-5 text-amber-300" />
      </button>
    </div>
  );
}
