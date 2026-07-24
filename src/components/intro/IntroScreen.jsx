import React, { useEffect } from 'react';
import { useJourney } from '../../context/JourneyContext';
import MascotBubble from '../shared/MascotBubble';
import { Sparkles, ArrowRight, BookOpen, Cpu, Trophy, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function IntroScreen() {
  const { setCurrentPhase, completePhase } = useJourney();

  const handleStartJourney = () => {
    completePhase('intro');
    setCurrentPhase('wonder');
  };

  const learningObjectives = [
    { title: "Understand Division as Fractions", desc: "Discover how any division problem a ÷ b equals the fraction a/b." },
    { title: "Convert to Mixed Numbers", desc: "Express whole-number division results as mixed numbers in simplest form." },
    { title: "Divide Fractions by Whole Numbers", desc: "Partition proper fractions like 1/2 or 3/4 into equal smaller pieces." },
    { title: "Solve Equal-Sharing Word Problems", desc: "Apply fraction division to real-world scenarios with friends and recipes." }
  ];

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-5xl mx-auto w-full h-full overflow-hidden select-none">
      {/* Mascot Speech Bubble */}
      <MascotBubble text="Welcome to Fractions as Division! Join me on an exciting learning journey to discover how sharing creates fractions!" />

      {/* Main Intro Card */}
      <div className="w-full flex-1 glass-panel rounded-3xl p-6 flex flex-col justify-between border-2 border-amber-500/40 shadow-glow-gold my-2 relative overflow-hidden">
        {/* Top Header Badge & Title */}
        <div className="text-center my-1">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#ffcf4d] animate-pulse" />
            <span>Singapore MOE Curriculum · Primary 5 Mathematics</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            Fractions <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] to-[#ffcf4d]">as Division</span>
          </h1>
          <p className="text-sm sm:text-base font-bold text-amber-200/90 mt-1">
            Master the core concept: <span className="font-black text-white bg-black/40 px-2 py-0.5 rounded-lg border border-white/10">a ÷ b = a/b</span>
          </p>
        </div>

        {/* 4 Learning Objectives Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3">
          {learningObjectives.map((obj, idx) => (
            <div key={idx} className="bg-black/30 rounded-2xl p-3.5 border border-white/10 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black flex items-center justify-center text-sm shrink-0 shadow-sm">
                {idx + 1}
              </div>
              <div>
                <h4 className="text-sm font-black text-white mb-0.5">{obj.title}</h4>
                <p className="text-xs font-bold text-slate-300 leading-snug">{obj.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Start Journey CTA Button */}
        <button
          onClick={handleStartJourney}
          className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black text-xl shadow-glow-gold hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 my-2"
        >
          <span>🚀 Start Your Learning Journey!</span>
          <ArrowRight className="w-6 h-6 stroke-[3]" />
        </button>

        {/* 3 Secondary Feature Pills */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/10 text-center">
          <div className="bg-white/5 rounded-xl p-2 border border-white/5 flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-black text-white">Learn & Split</span>
          </div>
          <div className="bg-white/5 rounded-xl p-2 border border-white/5 flex items-center justify-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-black text-white">4 Simulations</span>
          </div>
          <div className="bg-white/5 rounded-xl p-2 border border-white/5 flex items-center justify-center gap-2">
            <Trophy className="w-4 h-4 text-pink-400" />
            <span className="text-xs font-black text-white">10 Game Worlds</span>
          </div>
        </div>
      </div>
    </div>
  );
}
