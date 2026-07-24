import React from 'react';
import { useJourney } from '../../context/JourneyContext';
import { Sparkles, Play, BookOpen, Cpu, Trophy, ArrowRight } from 'lucide-react';
import MascotBubble from '../shared/MascotBubble';

export default function IntroScreen() {
  const { setCurrentPhase, completePhase } = useJourney();

  const handleStart = () => {
    completePhase('intro');
    setCurrentPhase('wonder');
  };

  const journeyPhases = [
    { num: '01', title: 'Wonder', desc: 'Curiosity Scenario', icon: '🤔' },
    { num: '02', title: 'Story', desc: 'Illustrated Narrative', icon: '📖' },
    { num: '03', title: 'Simulate', desc: '4 Manipulative Stations', icon: '🍫' },
    { num: '04', title: 'Play', desc: '10 Themed Worlds', icon: '🎮' },
    { num: '05', title: 'Reflect', desc: 'Certificate & Scoreboard', icon: '🏆' },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-4xl mx-auto w-full h-full overflow-hidden select-none">
      {/* Top Mascot Greeting */}
      <MascotBubble text="Ready to split things fairly? Join me on a journey to discover how sharing and dividing create fractions!" />

      {/* Main Intro Card */}
      <div className="w-full flex-1 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-2 border-white/20 shadow-glow-purple relative overflow-hidden my-2">
        {/* Decorative Top Glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
        
        {/* Curriculum Badge */}
        <div className="self-center flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#ffcf4d] animate-pulse" />
          <span>Singapore MOE Curriculum · Grade 5</span>
        </div>

        {/* Title */}
        <div className="text-center my-1">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            Fractions <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] to-[#ffcf4d]">as Division</span>
          </h1>
          <p className="text-sm sm:text-base font-bold text-amber-200/90 mt-1">
            Understanding division as equal sharing: <span className="font-black text-white bg-black/40 px-2.5 py-0.5 rounded-lg border border-white/10">a ÷ b = a/b</span>
          </p>
        </div>

        {/* YOUR LEARNING JOURNEY Panel */}
        <div className="my-2 bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="text-xs uppercase tracking-widest font-black text-amber-300 mb-2.5 text-center">
            YOUR LEARNING JOURNEY
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {journeyPhases.map((p, idx) => (
              <div
                key={idx}
                className="bg-white/5 rounded-xl p-2.5 border border-white/10 flex items-center gap-2.5"
              >
                <div className="text-2xl shrink-0">{p.icon}</div>
                <div>
                  <div className="text-xs font-black text-[#ffcf4d]">{p.num}. {p.title}</div>
                  <div className="text-[11px] text-slate-300 font-semibold leading-tight">{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Begin Journey CTA */}
        <button
          onClick={handleStart}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black text-xl shadow-glow-gold hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 my-2"
        >
          <Play className="w-6 h-6 fill-slate-950" />
          <span>🚀 Begin Your Journey!</span>
        </button>

        {/* 3 Secondary Cards */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/10 text-center">
          <div className="bg-white/5 rounded-xl p-2.5 border border-white/5 flex flex-col items-center justify-center">
            <BookOpen className="w-4 h-4 text-amber-400 mb-1" />
            <div className="text-xs font-extrabold text-white">Learn & Split</div>
          </div>
          <div className="bg-white/5 rounded-xl p-2.5 border border-white/5 flex flex-col items-center justify-center">
            <Cpu className="w-4 h-4 text-cyan-400 mb-1" />
            <div className="text-xs font-extrabold text-white">Simulations</div>
          </div>
          <div className="bg-white/5 rounded-xl p-2.5 border border-white/5 flex flex-col items-center justify-center">
            <Trophy className="w-4 h-4 text-pink-400 mb-1" />
            <div className="text-xs font-extrabold text-white">10 Game Worlds</div>
          </div>
        </div>
      </div>
    </div>
  );
}
