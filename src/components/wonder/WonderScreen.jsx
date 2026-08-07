import React, { useState, useEffect } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { wonderHooks } from '../../data/wonderBank';
import { Sparkles, RefreshCw } from 'lucide-react';
import { speakText, stopAudio } from '../../utils/audio';

export default function WonderScreen() {
  const { completePhase } = useJourney();
  const [hookIndex, setHookIndex] = useState(0);
  const currentHook = wonderHooks[hookIndex] || wonderHooks[0];

  useEffect(() => {
    if (currentHook) {
      speakText(currentHook.scenarioText);
    }
    return () => {
      stopAudio(); // Stop audio when leaving WonderScreen
    };
  }, [hookIndex]);

  const handleNextHook = () => {
    const nextIdx = (hookIndex + 1) % wonderHooks.length;
    setHookIndex(nextIdx);
  };

  const handleInvestigate = () => {
    stopAudio();
    completePhase('wonder');
  };

  const handleMascotTap = () => {
    speakText("Hmm... I wonder...");
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between px-4 py-2 max-w-4xl mx-auto w-full h-full overflow-hidden select-none z-10">
      {/* 1. Top Glowing Big Question Mark Circle */}
      <div className="relative flex items-center justify-center my-1">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#6366f1] to-[#818cf8] flex items-center justify-center shadow-glow-purple border-4 border-white/30">
          <span className="text-3xl sm:text-4xl font-black text-white drop-shadow-md">?</span>
        </div>
      </div>

      {/* 2. Mascot Avatar & Speech Bubble */}
      <div
        onClick={handleMascotTap}
        className="flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform my-1"
      >
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] p-0.5 shadow-glow-gold z-10">
          <div className="w-full h-full rounded-full bg-[#2b1a4a] flex items-center justify-center text-2xl border border-white/20">
            🦁
          </div>
        </div>

        <div className="bg-white text-slate-950 px-5 py-1.5 rounded-full font-black text-xs sm:text-sm shadow-xl border-2 border-amber-400 -mt-2 z-20 flex items-center gap-1.5">
          <span className="font-black text-slate-950">Hmm... I wonder...</span>
          <span>🧐</span>
        </div>
      </div>

      {/* 3. Central Wonder Question Card Box */}
      <div className="w-full max-w-xl glass-panel bg-[#231745]/95 border-2 border-white/20 rounded-3xl p-5 sm:p-7 flex flex-col items-center justify-between text-center shadow-2xl relative my-1">
        <button
          onClick={handleNextHook}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/15 hover:bg-white/25 text-amber-300 transition-all active:scale-95 cursor-pointer border border-white/10"
          title="Try another scenario"
        >
          <RefreshCw className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="text-4xl sm:text-5xl mb-2">🧺</div>

        <h2 className="text-xl sm:text-3xl font-black text-white leading-snug tracking-wide drop-shadow-md">
          "{currentHook.scenarioText}"
        </h2>

        <p className="text-sm sm:text-base font-bold text-amber-300 mt-3 bg-black/40 px-4 py-2 rounded-xl border border-white/10">
          "{currentHook.subPrompt}"
        </p>

        <div className="mt-3 px-5 py-2 rounded-full bg-amber-400/20 border-2 border-amber-400 text-amber-300 text-xs sm:text-sm font-black tracking-wide shadow-md">
          💡 {currentHook.hintChip}
        </div>
      </div>

      {/* 4. Instant Single-Click Primary CTA Discover Button */}
      <button
        onClick={handleInvestigate}
        className="my-2 py-3.5 px-10 rounded-full bg-gradient-to-r from-[#818cf8] via-[#6366f1] to-[#a855f7] text-white font-black text-base sm:text-lg shadow-glow-purple hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer border-2 border-white/20"
      >
        <Sparkles className="w-5 h-5 text-amber-300 stroke-[2.5]" />
        <span>Let's Discover!</span>
        <Sparkles className="w-5 h-5 text-amber-300 stroke-[2.5]" />
      </button>
    </div>
  );
}
