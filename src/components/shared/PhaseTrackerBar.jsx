import React from 'react';
import { useJourney } from '../../context/JourneyContext';
import { Check, Lock } from 'lucide-react';

const phaseList = [
  { id: 'intro', num: '01', label: 'Intro' },
  { id: 'wonder', num: '02', label: 'Wonder' },
  { id: 'story', num: '03', label: 'Story' },
  { id: 'simulate', num: '04', label: 'Simulate' },
  { id: 'play', num: '05', label: 'Play' },
  { id: 'reflect', num: '06', label: 'Reflect' },
];

export default function PhaseTrackerBar() {
  const { currentPhase, setCurrentPhase, unlockedPhases, completedPhases } = useJourney();

  return (
    <div className="w-full bg-[#150b28]/90 border-b border-white/10 px-4 py-2 flex items-center justify-between z-40 select-none backdrop-blur-md shrink-0">
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-1 sm:gap-4">
        {phaseList.map((phase, idx) => {
          const isActive = currentPhase === phase.id;
          const isCompleted = completedPhases[phase.id];
          const isUnlocked = unlockedPhases[phase.id];

          return (
            <React.Fragment key={phase.id}>
              <button
                onClick={() => isUnlocked && setCurrentPhase(phase.id)}
                disabled={!isUnlocked}
                className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-900 font-extrabold shadow-glow-gold scale-105'
                    : isCompleted
                    ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold hover:bg-emerald-500/30'
                    : isUnlocked
                    ? 'bg-white/10 text-white/90 font-bold hover:bg-white/20'
                    : 'bg-white/5 text-white/30 cursor-not-allowed border border-white/5'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    isActive
                      ? 'bg-slate-900 text-[#f5a623]'
                      : isCompleted
                      ? 'bg-emerald-500 text-slate-950'
                      : isUnlocked
                      ? 'bg-white/20 text-white'
                      : 'bg-white/10 text-white/40'
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : !isUnlocked ? <Lock className="w-3 h-3" /> : phase.num}
                </div>
                <span className="text-xs sm:text-sm tracking-wide hidden xs:inline">{phase.label}</span>
              </button>

              {idx < phaseList.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-0.5 sm:mx-1 rounded-full transition-colors ${
                    completedPhases[phase.id] ? 'bg-emerald-500/60' : 'bg-white/10'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
