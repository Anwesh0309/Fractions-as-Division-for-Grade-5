import React from 'react';
import { useJourney } from '../../context/JourneyContext';
import { Sparkles, Play, BookOpen, Cpu, Trophy, X, Compass } from 'lucide-react';

export default function OnboardingModal({ isOpen, onClose }) {
  const { setCurrentPhase, unlockedPhases } = useJourney();

  if (!isOpen) return null;

  const handleStart = () => {
    onClose();
    setCurrentPhase('wonder');
  };

  const phases = [
    { id: 'wonder', num: '01', title: 'Wonder', desc: 'Curiosity Scenario', icon: '🤔' },
    { id: 'story', num: '02', title: 'Story', desc: 'Illustrated Narrative', icon: '📖' },
    { id: 'simulate', num: '03', title: 'Simulate', desc: '4 Manipulative Stations', icon: '🍫' },
    { id: 'play', num: '04', title: 'Play', desc: '10 Themed Worlds', icon: '🎮' },
    { id: 'reflect', num: '05', title: 'Reflect', desc: 'Certificate & Scoreboard', icon: '🏆' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg animate-fade-in select-none">
      {/* Background Floating Glyphs */}
      <div className="bg-glyph top-10 left-10 text-8xl opacity-5">¾</div>
      <div className="bg-glyph bottom-12 right-12 text-9xl opacity-5">7÷4</div>
      <div className="bg-glyph top-1/2 left-8 text-7xl opacity-5">a/b</div>

      <div className="max-w-2xl w-full rounded-3xl glass-panel p-6 sm:p-8 border-2 border-white/20 shadow-glow-purple relative flex flex-col max-h-[92vh] overflow-y-auto">
        {/* Close X */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Badge */}
        <div className="self-center flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#ffcf4d]" />
          <span>Singapore MOE Curriculum · Grade 5</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-black text-center text-white mb-2">
          Fractions <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] to-[#ffcf4d]">as Division</span>
        </h1>

        {/* Mascot Greeting */}
        <div className="flex items-center justify-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10 my-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] flex items-center justify-center text-2xl shadow-glow-gold shrink-0">
            🐻
          </div>
          <p className="text-sm sm:text-base font-bold text-amber-200">
            "Ready to split things fairly? Join me on a journey to discover how sharing and dividing create fractions!" 🍕
          </p>
        </div>

        {/* Journey Grid */}
        <div className="my-3">
          <h3 className="text-xs uppercase tracking-widest font-black text-slate-400 mb-2 text-center">
            YOUR LEARNING JOURNEY
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {phases.map((p) => (
              <div
                key={p.id}
                className="bg-white/5 rounded-xl p-2.5 border border-white/10 flex items-center gap-2"
              >
                <div className="text-xl shrink-0">{p.icon}</div>
                <div>
                  <div className="text-xs font-black text-[#ffcf4d]">{p.num}. {p.title}</div>
                  <div className="text-[11px] text-slate-300 font-semibold leading-tight">{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Primary CTA */}
        <button
          onClick={handleStart}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black text-xl shadow-glow-gold hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 my-2"
        >
          <Play className="w-6 h-6 fill-slate-950" />
          <span>🚀 Begin Your Journey!</span>
        </button>

        {/* 3 Secondary Cards */}
        <div className="grid grid-cols-3 gap-2 mt-2 pt-3 border-t border-white/10">
          <div className="bg-white/5 rounded-xl p-2 text-center border border-white/5">
            <BookOpen className="w-4 h-4 mx-auto text-amber-400 mb-1" />
            <div className="text-xs font-extrabold">Learn & Split</div>
          </div>
          <div className="bg-white/5 rounded-xl p-2 text-center border border-white/5">
            <Cpu className="w-4 h-4 mx-auto text-cyan-400 mb-1" />
            <div className="text-xs font-extrabold">Simulations</div>
          </div>
          <div className="bg-white/5 rounded-xl p-2 text-center border border-white/5">
            <Trophy className="w-4 h-4 mx-auto text-pink-400 mb-1" />
            <div className="text-xs font-extrabold">10 Game Worlds</div>
          </div>
        </div>
      </div>
    </div>
  );
}
