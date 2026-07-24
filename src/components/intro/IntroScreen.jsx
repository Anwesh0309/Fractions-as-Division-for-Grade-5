import React from 'react';
import { useJourney } from '../../context/JourneyContext';

export default function IntroScreen() {
  const { completePhase, setCurrentPhase } = useJourney();

  const handleBeginJourney = () => {
    completePhase('intro');
    setCurrentPhase('wonder');
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between px-4 py-4 max-w-3xl mx-auto w-full h-full overflow-y-auto select-none z-10 text-center font-sans">
      {/* 1. Top Badge Tag matching screenshot */}
      <div className="my-1">
        <span className="px-4 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200 text-[11px] font-bold tracking-wider inline-flex items-center gap-1.5 shadow-sm">
          <span className="text-amber-400">✨</span>
          <span>Singapore MOE Curriculum · Grade 5</span>
        </span>
      </div>

      {/* 2. Big Main Title: "Division as Fraction" matching screenshot typography */}
      <div className="my-2 space-y-1">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none">
          <span className="text-[#f87171]">Division </span>
          <span className="text-white">as </span>
          <span className="text-[#facc15]">Fraction</span>
        </h1>
        <p className="text-xs sm:text-sm font-extrabold text-[#facc15] tracking-wide mt-1">
          DivideQuest · Equal Sharing Adventure
        </p>
      </div>

      {/* 3. Mascot Avatar & Speech Bubble Centerpiece matching screenshot */}
      <div className="flex items-center justify-center gap-3 my-2 max-w-md mx-auto">
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] border-2 border-white flex items-center justify-center text-3xl shadow-glow-gold shrink-0">
          🦁
        </div>

        <div className="bg-white text-slate-950 px-5 py-2.5 rounded-2xl rounded-tl-none border border-amber-400 shadow-xl text-left relative">
          <p className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
            Hi! I'm Alex. Ready to share? 🍕
          </p>
        </div>
      </div>

      {/* 4. Description Paragraph matching screenshot font & bolding */}
      <p className="text-xs sm:text-sm font-semibold text-slate-300 max-w-xl mx-auto my-2 leading-relaxed">
        Learn to express division as a <span className="text-[#facc15] font-black">fraction</span>, connect whole number division to mixed numbers, and master equal sharing!
      </p>

      {/* 5. YOUR LEARNING JOURNEY Card matching screenshot 1:1 */}
      <div className="w-full max-w-2xl bg-[#1c1238]/80 border border-white/10 rounded-3xl p-5 sm:p-6 my-3 shadow-2xl text-center">
        <div className="text-[11px] font-black uppercase tracking-widest text-[#facc15] mb-5">
          YOUR LEARNING JOURNEY
        </div>

        {/* Top Row: Wonder -> Story -> Simulate -> */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-4">
          {/* Wonder Node */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-sm shrink-0">
              🔍
            </div>
            <div className="text-left">
              <div className="text-xs font-black text-white leading-none">Wonder</div>
              <div className="text-[9px] text-slate-400 font-semibold mt-0.5">A sharing mystery!</div>
            </div>
          </div>

          <span className="text-slate-500 font-bold text-xs">→</span>

          {/* Story Node */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-sm shrink-0">
              📖
            </div>
            <div className="text-left">
              <div className="text-xs font-black text-white leading-none">Story</div>
              <div className="text-[9px] text-slate-400 font-semibold mt-0.5">See division in action</div>
            </div>
          </div>

          <span className="text-slate-500 font-bold text-xs">→</span>

          {/* Simulate Node */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-sm shrink-0">
              🧪
            </div>
            <div className="text-left">
              <div className="text-xs font-black text-white leading-none">Simulate</div>
              <div className="text-[9px] text-slate-400 font-semibold mt-0.5">4 Interactive labs</div>
            </div>
          </div>

          <span className="text-slate-500 font-bold text-xs hidden sm:inline">→</span>
        </div>

        {/* Bottom Row: Play -> Reflect */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {/* Play Node */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-sm shrink-0">
              🎮
            </div>
            <div className="text-left">
              <div className="text-xs font-black text-white leading-none">Play</div>
              <div className="text-[9px] text-slate-400 font-semibold mt-0.5">100 challenges</div>
            </div>
          </div>

          <span className="text-slate-500 font-bold text-xs">→</span>

          {/* Reflect Node */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-sm shrink-0">
              📋
            </div>
            <div className="text-left">
              <div className="text-xs font-black text-white leading-none">Reflect</div>
              <div className="text-[9px] text-slate-400 font-semibold mt-0.5">What did you learn?</div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Gold Pill CTA Button matching screenshot */}
      <div className="my-2">
        <button
          onClick={handleBeginJourney}
          className="py-3.5 px-10 rounded-full bg-gradient-to-r from-amber-400 via-[#f5a623] to-pink-500 text-slate-950 font-black text-lg shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
        >
          <span>🚀 Begin Your Journey!</span>
        </button>
      </div>

      {/* 7. 3 Secondary Feature Cards at Bottom matching screenshot */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md mx-auto my-2">
        <div className="bg-[#1c1238]/90 border border-white/10 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-2xl mb-1">🎯</span>
          <span className="text-xs font-black text-white">100 Questions</span>
        </div>

        <div className="bg-[#1c1238]/90 border border-white/10 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-2xl mb-1">🍕</span>
          <span className="text-xs font-black text-white">Equal Groups</span>
        </div>

        <div className="bg-[#1c1238]/90 border border-white/10 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-2xl mb-1">✨</span>
          <span className="text-xs font-black text-white">Badges & XP</span>
        </div>
      </div>
    </div>
  );
}
