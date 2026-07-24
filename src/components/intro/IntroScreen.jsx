import React from 'react';
import { useJourney } from '../../context/JourneyContext';

export default function IntroScreen() {
  const { completePhase, setCurrentPhase } = useJourney();

  const handleBeginJourney = () => {
    completePhase('intro');
    setCurrentPhase('wonder');
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between px-4 py-4 max-w-3xl mx-auto w-full h-full overflow-y-auto select-none z-10 text-center">
      {/* 1. Top Badge Tag */}
      <div className="my-1">
        <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#ffcf4d] text-xs font-black tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm">
          <span>✨ Grade 5 - Fractions and Divisions Adventure</span>
        </span>
      </div>

      {/* 2. Big Title: "Division as Fraction" matching screenshot typography */}
      <div className="my-2 space-y-1">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none">
          <span className="text-[#f87171]">Division </span>
          <span className="text-white">as </span>
          <span className="text-[#facc15]">Fraction</span>
        </h1>
        <p className="text-xs sm:text-sm font-extrabold text-[#facc15] tracking-wide mt-1">
          Grade 5 Mathematics · Fractions & Division
        </p>
      </div>

      {/* 3. Mascot Avatar & Speech Bubble Centerpiece matching screenshot */}
      <div className="flex items-center justify-center gap-3 my-2 max-w-md mx-auto">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] border-2 border-white flex items-center justify-center text-3xl shadow-glow-gold shrink-0">
          🦁
        </div>

        <div className="bg-white text-slate-950 px-4 py-2.5 rounded-2xl rounded-tl-none border border-amber-400 shadow-xl text-left relative">
          <p className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
            Hi! I'm Alex. Ready to discover fractions as division? 🍕
          </p>
        </div>
      </div>

      {/* 4. Description Paragraph */}
      <p className="text-xs sm:text-sm font-semibold text-slate-300 max-w-lg mx-auto my-2 leading-relaxed">
        Learn to express division as a fraction (<span className="text-[#facc15] font-black">a ÷ b = a/b</span>), divide whole numbers to give fraction/mixed-number answers, and master equal sharing!
      </p>

      {/* 5. YOUR LEARNING JOURNEY Card Box matching screenshot */}
      <div className="w-full max-w-xl bg-[#231745]/80 border border-white/10 rounded-3xl p-5 my-3 shadow-2xl">
        <div className="text-[11px] font-black uppercase tracking-widest text-[#facc15] mb-4">
          YOUR LEARNING JOURNEY
        </div>

        {/* Top Row: Wonder -> Story -> Simulate */}
        <div className="grid grid-cols-3 gap-2 items-center text-center text-xs font-bold text-white mb-3">
          <div className="flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-base mb-1">
              🔍
            </div>
            <span className="font-black">Wonder</span>
            <span className="text-[9px] text-slate-400 font-semibold">A division mystery!</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-base mb-1">
              📖
            </div>
            <span className="font-black">Story</span>
            <span className="text-[9px] text-slate-400 font-semibold">See fractions in action</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-base mb-1">
              🧪
            </div>
            <span className="font-black">Simulate</span>
            <span className="text-[9px] text-slate-400 font-semibold">4 Interactive labs</span>
          </div>
        </div>

        {/* Bottom Row: Play -> Reflect */}
        <div className="grid grid-cols-2 gap-4 items-center text-center text-xs font-bold text-white max-w-xs mx-auto">
          <div className="flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-base mb-1">
              🎮
            </div>
            <span className="font-black">Play</span>
            <span className="text-[9px] text-slate-400 font-semibold">100 challenges</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-base mb-1">
              📋
            </div>
            <span className="font-black">Reflect</span>
            <span className="text-[9px] text-slate-400 font-semibold">What did you learn?</span>
          </div>
        </div>
      </div>

      {/* 6. Gold CTA Button matching screenshot */}
      <div className="my-2">
        <button
          onClick={handleBeginJourney}
          className="py-3.5 px-10 rounded-full bg-gradient-to-r from-amber-400 via-[#f5a623] to-pink-500 text-slate-950 font-black text-lg shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
        >
          <span>🚀 Begin Your Journey!</span>
        </button>
      </div>

      {/* 7. 3 Secondary Feature Boxes matching screenshot */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-lg mx-auto my-2">
        <div className="bg-[#231745]/90 border border-white/10 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-md">
          <span className="text-2xl mb-1">🎯</span>
          <span className="text-xs font-black text-white">100 Questions</span>
        </div>

        <div className="bg-[#231745]/90 border border-white/10 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-md">
          <span className="text-2xl mb-1">🍕</span>
          <span className="text-xs font-black text-white">Equal Sharing</span>
        </div>

        <div className="bg-[#231745]/90 border border-white/10 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-md">
          <span className="text-2xl mb-1">✨</span>
          <span className="text-xs font-black text-white">Badges & XP</span>
        </div>
      </div>
    </div>
  );
}
