import React from 'react';
import { useJourney } from '../../context/JourneyContext';

export default function IntroScreen() {
  const { completePhase } = useJourney();

  const handleBeginJourney = () => {
    completePhase('intro');
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between px-4 py-1.5 max-w-3xl mx-auto w-full h-full overflow-hidden select-none z-10 text-center font-sans">
      {/* 1. Top Badge Tag */}
      <div className="my-0.5">
        <span className="px-4 py-1 rounded-full bg-white/15 border-2 border-white/20 text-white text-xs sm:text-sm font-black tracking-wider inline-flex items-center gap-1.5 shadow-md">
          <span className="text-amber-300 text-sm">✨</span>
          <span>Grade 5 · Fractions as Division Adventure</span>
        </span>
      </div>

      {/* 2. Big Main Title: "Division as Fraction" */}
      <div className="my-1 space-y-0.5">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none drop-shadow-lg">
          <span className="text-[#f87171]">Division </span>
          <span className="text-white">as </span>
          <span className="text-[#facc15]">Fraction</span>
        </h1>
        <p className="text-sm sm:text-base font-black text-[#facc15] tracking-wide mt-1 drop-shadow">
          DivideQuest · Equal Sharing Adventure
        </p>
      </div>

      {/* 3. Mascot Avatar & Speech Bubble Centerpiece */}
      <div className="flex items-center justify-center gap-3 my-1 max-w-md mx-auto">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] border-2 border-white flex items-center justify-center text-3xl shadow-glow-gold shrink-0">
          🦁
        </div>

        <div className="bg-white text-slate-950 px-4 py-2 rounded-2xl rounded-tl-none border-2 border-amber-400 shadow-xl text-left relative">
          <p className="text-xs sm:text-sm font-black text-slate-950 leading-snug">
            Hi! I'm Alex. Ready to share equally? 🍕
          </p>
        </div>
      </div>

      {/* 4. Learning Objective Paragraph */}
      <p className="text-xs sm:text-sm font-bold text-slate-100 max-w-xl mx-auto my-1 leading-relaxed bg-black/30 px-4 py-2 rounded-2xl border border-white/10">
        Learn to express division as a <span className="text-[#facc15] font-black text-sm sm:text-base underline underline-offset-2">fraction</span>, connect whole number division to mixed numbers, and master equal sharing!
      </p>

      {/* 5. YOUR LEARNING JOURNEY Card */}
      <div className="w-full max-w-2xl bg-[#1c1238]/95 border-2 border-white/15 rounded-3xl p-3 sm:p-4 my-1 shadow-2xl text-center">
        <div className="text-xs sm:text-sm font-black uppercase tracking-widest text-[#facc15] mb-2 drop-shadow">
          🗺️ YOUR LEARNING JOURNEY
        </div>

        {/* Top Row: Wonder -> Story -> Simulate */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300 flex items-center justify-center text-sm shrink-0">
              🔍
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white leading-none">1. Wonder</div>
              <div className="text-[10px] text-amber-200 font-bold mt-0.5">Sharing mystery</div>
            </div>
          </div>

          <span className="text-amber-400 font-black text-sm">→</span>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300 flex items-center justify-center text-sm shrink-0">
              📖
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white leading-none">2. Story</div>
              <div className="text-[10px] text-amber-200 font-bold mt-0.5">Division in action</div>
            </div>
          </div>

          <span className="text-amber-400 font-black text-sm">→</span>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300 flex items-center justify-center text-sm shrink-0">
              🧪
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white leading-none">3. Simulate</div>
              <div className="text-[10px] text-amber-200 font-bold mt-0.5">4 Interactive labs</div>
            </div>
          </div>

          <span className="text-amber-400 font-black text-sm hidden sm:inline">→</span>
        </div>

        {/* Bottom Row: Practice -> Reflect */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300 flex items-center justify-center text-sm shrink-0">
              🎮
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white leading-none">4. Practice</div>
              <div className="text-[10px] text-amber-200 font-bold mt-0.5">100 challenges</div>
            </div>
          </div>

          <span className="text-amber-400 font-black text-sm">→</span>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300 flex items-center justify-center text-sm shrink-0">
              📋
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white leading-none">5. Reflect</div>
              <div className="text-[10px] text-amber-200 font-bold mt-0.5">Certificate & Stats</div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Single-click Gold Pill CTA Button */}
      <div className="my-1">
        <button
          onClick={handleBeginJourney}
          className="py-3.5 px-10 rounded-full bg-gradient-to-r from-amber-400 via-[#f5a623] to-pink-500 text-slate-950 font-black text-lg shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer border-2 border-white/20"
        >
          <span>🚀 Begin Your Journey!</span>
        </button>
      </div>

      {/* 7. 3 Secondary Feature Cards */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-md mx-auto my-1">
        <div className="bg-[#1c1238]/95 border-2 border-white/15 p-2.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-2xl mb-0.5">🎯</span>
          <span className="text-xs font-black text-white">100 Questions</span>
        </div>

        <div className="bg-[#1c1238]/95 border-2 border-white/15 p-2.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-2xl mb-0.5">🍕</span>
          <span className="text-xs font-black text-white">Equal Groups</span>
        </div>

        <div className="bg-[#1c1238]/95 border-2 border-white/15 p-2.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-2xl mb-0.5">✨</span>
          <span className="text-xs font-black text-white">Badges & XP</span>
        </div>
      </div>
    </div>
  );
}
