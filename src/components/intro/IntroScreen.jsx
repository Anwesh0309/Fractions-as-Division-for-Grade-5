import React from 'react';
import { useJourney } from '../../context/JourneyContext';
import { Rocket, Sparkles, BookOpen, Layers, Award } from 'lucide-react';

export default function IntroScreen() {
  const { completePhase, setCurrentPhase } = useJourney();

  const handleBeginJourney = () => {
    completePhase('intro');
    setCurrentPhase('wonder');
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between px-4 py-2 max-w-4xl mx-auto w-full h-full overflow-y-auto select-none z-10">
      {/* 1. Main Welcome Card Box matching reference landing screenshot */}
      <div className="w-full flex-1 glass-panel bg-[#1c1238]/95 border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center text-center shadow-2xl relative my-2 min-h-[440px]">
        {/* Top Badge Tag */}
        <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#ffcf4d] text-xs font-black tracking-wider uppercase flex items-center gap-2 shadow-sm">
          <span>✨ Grade 5 - Fractions and Divisions Adventure</span>
        </div>

        {/* Big Bold Colorful Title Header */}
        <div className="my-3 space-y-1">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#ffcf4d] drop-shadow-md">
            Division as a Fraction
          </h1>
          <p className="text-xl sm:text-2xl font-extrabold text-[#facc15] drop-shadow">
            Grade 5 Mathematics
          </p>
        </div>

        {/* Mascot Avatar & Speech Bubble Centerpiece */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 my-2 max-w-xl">
          {/* Avatar Icon Box */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] border-4 border-white flex items-center justify-center text-4xl sm:text-5xl shadow-glow-gold shrink-0">
            🦁
          </div>

          {/* Speech Bubble Box */}
          <div className="bg-white text-slate-950 p-4 sm:p-5 rounded-3xl rounded-tl-none border-2 border-amber-400 shadow-xl text-left relative">
            <p className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
              "Hi! I'm <span className="text-amber-600 font-black">Alex</span>! Ready to discover how sharing whole pizzas & splitting bars turned division into awesome fractions?"
            </p>
          </div>
        </div>

        {/* 5-Phase Learning Journey Preview Box */}
        <div className="w-full max-w-2xl bg-black/40 border border-white/10 rounded-2xl p-4 my-3 text-left">
          <h4 className="text-xs font-black uppercase tracking-wider text-amber-300 mb-2.5 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Your 5-Phase Learning Journey</span>
          </h4>
          <div className="grid grid-cols-5 gap-2 text-center text-[11px] font-bold text-slate-300">
            <div className="bg-white/5 p-2 rounded-xl border border-white/10 flex flex-col items-center">
              <span className="text-base mb-0.5">🔍</span>
              <span className="text-[#facc15] font-black">01 Wonder</span>
            </div>
            <div className="bg-white/5 p-2 rounded-xl border border-white/10 flex flex-col items-center">
              <span className="text-base mb-0.5">📖</span>
              <span>02 Story</span>
            </div>
            <div className="bg-white/5 p-2 rounded-xl border border-white/10 flex flex-col items-center">
              <span className="text-base mb-0.5">🧪</span>
              <span>03 Simulate</span>
            </div>
            <div className="bg-white/5 p-2 rounded-xl border border-white/10 flex flex-col items-center">
              <span className="text-base mb-0.5">🎮</span>
              <span>04 Play</span>
            </div>
            <div className="bg-white/5 p-2 rounded-xl border border-white/10 flex flex-col items-center">
              <span className="text-base mb-0.5">📋</span>
              <span>05 Reflect</span>
            </div>
          </div>
        </div>

        {/* Big Gold Begin Journey CTA Button */}
        <button
          onClick={handleBeginJourney}
          className="w-full max-w-md py-4 px-8 rounded-full bg-gradient-to-r from-amber-400 via-[#f5a623] to-pink-500 text-slate-950 font-black text-lg sm:text-xl shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 my-2"
        >
          <Rocket className="w-6 h-6 stroke-[3]" />
          <span>🚀 Begin Your Journey!</span>
        </button>
      </div>

      {/* 2. 3 Secondary Feature Cards Bottom Row matching reference landing screenshot */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 my-2">
        <div className="bg-[#1c1238]/90 border border-white/10 p-3.5 rounded-2xl flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h5 className="text-xs font-black text-white">Visual Stories</h5>
            <p className="text-[11px] font-semibold text-slate-300">Relatable real-world problems</p>
          </div>
        </div>

        <div className="bg-[#1c1238]/90 border border-white/10 p-3.5 rounded-2xl flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h5 className="text-xs font-black text-white">4 Simulations</h5>
            <p className="text-[11px] font-semibold text-slate-300">Interactive manipulatives</p>
          </div>
        </div>

        <div className="bg-[#1c1238]/90 border border-white/10 p-3.5 rounded-2xl flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h5 className="text-xs font-black text-white">100+ Questions</h5>
            <p className="text-[11px] font-semibold text-slate-300">Earn stars & certificates</p>
          </div>
        </div>
      </div>
    </div>
  );
}
