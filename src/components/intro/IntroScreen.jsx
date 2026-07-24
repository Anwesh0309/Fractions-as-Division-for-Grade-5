import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { Volume2, VolumeX, Sparkles, Target, PieChart, Award, ArrowRight } from 'lucide-react';
import { setMuteState, isMuted, speakText } from '../../utils/audio';

export default function IntroScreen() {
  const { setCurrentPhase, completePhase } = useJourney();
  const [muted, setMuted] = useState(isMuted());

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMuteState(next);
  };

  const handleStart = () => {
    completePhase('intro');
    setCurrentPhase('wonder');
  };

  const handleMascotTap = () => {
    speakText("Hi! I'm Leo. Ready to divide fairly?");
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-4 sm:p-6 overflow-hidden select-none bg-radial from-[#2b1a4a] via-[#1a1130] to-[#0f0a1c] text-white">
      {/* Floating Oversized Background Numbers */}
      <div className="bg-glyph top-6 left-16 text-6xl opacity-10 font-black">2</div>
      <div className="bg-glyph top-8 left-1/3 text-7xl opacity-10 font-black">10</div>
      <div className="bg-glyph top-5 left-1/2 text-6xl opacity-10 font-black">15</div>
      <div className="bg-glyph top-10 right-1/3 text-7xl opacity-10 font-black">20</div>
      <div className="bg-glyph top-6 right-1/4 text-8xl opacity-10 font-black">5</div>
      <div className="bg-glyph top-8 right-12 text-7xl opacity-10 font-black">50</div>
      <div className="bg-glyph bottom-12 left-12 text-8xl opacity-10 font-black">¾</div>
      <div className="bg-glyph bottom-10 right-16 text-9xl opacity-10 font-black">7÷4</div>

      {/* Top Right Audio Mute Button */}
      <div className="w-full flex justify-end z-30">
        <button
          onClick={handleToggleMute}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all shadow-md active:scale-95"
          title={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX className="w-5 h-5 text-rose-300" /> : <Volume2 className="w-5 h-5 text-emerald-300" />}
        </button>
      </div>

      {/* Main Content Container */}
      <div className="max-w-3xl w-full flex-1 flex flex-col items-center justify-center z-10 text-center space-y-4 my-auto">
        {/* Top Curriculum Pill Badge */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#2a1d48] border border-white/20 text-amber-300 text-xs font-black tracking-wide shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#facc15]" />
          <span>Singapore MOE Curriculum · Grade 5</span>
        </div>

        {/* Main Title: Fractions as Division */}
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none">
            <span className="text-[#ff6b4a]">Fractions </span>
            <span className="text-white">as </span>
            <span className="text-[#facc15]">Division</span>
          </h1>
          <p className="text-amber-400 font-extrabold text-sm sm:text-base mt-2 tracking-wide">
            DivideQuest · Equal Sharing Adventure
          </p>
        </div>

        {/* Mascot Avatar & Speech Bubble */}
        <div 
          onClick={handleMascotTap}
          className="flex items-center justify-center gap-3 cursor-pointer hover:scale-105 transition-transform my-1"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] p-1 shadow-glow-gold shrink-0">
            <div className="w-full h-full rounded-full bg-[#2b1a4a] flex items-center justify-center text-3xl border border-white/20">
              🦁
            </div>
          </div>
          <div className="bg-white text-slate-900 px-5 py-2.5 rounded-2xl rounded-tl-none font-black text-sm sm:text-base shadow-xl relative border-2 border-amber-400">
            Hi! I'm Leo. Ready to divide? 🍕
          </div>
        </div>

        {/* Description Paragraph */}
        <p className="text-sm sm:text-base font-bold text-slate-200/90 max-w-xl mx-auto leading-relaxed">
          Learn to split numbers into <span className="text-[#facc15] font-black">equal fractions</span>, connect division to mixed numbers, and master sharing scenarios for <span className="text-[#facc15] font-black">Grade 5</span>!
        </p>

        {/* YOUR LEARNING JOURNEY Container */}
        <div className="w-full max-w-2xl bg-[#1e143b]/90 border border-white/15 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-md my-2">
          <h3 className="text-xs uppercase tracking-widest font-black text-[#facc15] mb-3 text-center">
            YOUR LEARNING JOURNEY
          </h3>

          <div className="flex flex-col gap-3">
            {/* Top Row: Wonder -> Story -> Simulate */}
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10 text-left">
                <span className="text-xl">🔮</span>
                <div>
                  <div className="text-xs font-black text-white">Wonder</div>
                  <div className="text-[10px] text-slate-300 font-semibold">A sharing mystery!</div>
                </div>
              </div>

              <span className="text-white/40 font-bold text-sm">→</span>

              <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10 text-left">
                <span className="text-xl">📖</span>
                <div>
                  <div className="text-xs font-black text-white">Story</div>
                  <div className="text-[10px] text-slate-300 font-semibold">See division in action</div>
                </div>
              </div>

              <span className="text-white/40 font-bold text-sm">→</span>

              <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10 text-left">
                <span className="text-xl">🧪</span>
                <div>
                  <div className="text-xs font-black text-white">Simulate</div>
                  <div className="text-[10px] text-slate-300 font-semibold">4 Interactive labs</div>
                </div>
              </div>
            </div>

            {/* Bottom Row: Play -> Reflect */}
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10 text-left">
                <span className="text-xl">🎮</span>
                <div>
                  <div className="text-xs font-black text-white">Play</div>
                  <div className="text-[10px] text-slate-300 font-semibold">100 challenges</div>
                </div>
              </div>

              <span className="text-white/40 font-bold text-sm">→</span>

              <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10 text-left">
                <span className="text-xl">📜</span>
                <div>
                  <div className="text-xs font-black text-white">Reflect</div>
                  <div className="text-[10px] text-slate-300 font-semibold">What did you learn?</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Primary CTA Button */}
        <button
          onClick={handleStart}
          className="w-full max-w-md py-4 px-8 rounded-2xl bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 font-black text-xl shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 my-2"
        >
          <span>🚀 Begin Your Journey!</span>
        </button>

        {/* 3 Secondary Bottom Cards */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-lg pt-1">
          <div className="bg-[#241747]/90 border border-white/10 rounded-2xl p-3 flex flex-col items-center justify-center">
            <Target className="w-6 h-6 text-pink-400 mb-1" />
            <span className="text-xs font-extrabold text-white">100 Questions</span>
          </div>
          <div className="bg-[#241747]/90 border border-white/10 rounded-2xl p-3 flex flex-col items-center justify-center">
            <PieChart className="w-6 h-6 text-amber-400 mb-1" />
            <span className="text-xs font-extrabold text-white">Equal Sharing</span>
          </div>
          <div className="bg-[#241747]/90 border border-white/10 rounded-2xl p-3 flex flex-col items-center justify-center">
            <Award className="w-6 h-6 text-yellow-400 mb-1" />
            <span className="text-xs font-extrabold text-white">Badges & XP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
