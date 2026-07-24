import React from 'react';
import { useJourney } from '../../context/JourneyContext';
import { Check, Lock } from 'lucide-react';

const phaseList = [
  { id: 'wonder', num: '01', icon: '🔮', label: 'Wonder' },
  { id: 'story', num: '02', icon: '📖', label: 'Story' },
  { id: 'simulate', num: '03', icon: '🧪', label: 'Simulate' },
  { id: 'play', num: '04', icon: '🎮', label: 'Practice' },
  { id: 'reflect', num: '05', icon: '📜', label: 'Reflect' },
];

export default function PhaseTrackerBar() {
  const { currentPhase, setCurrentPhase, unlockedPhases, completedPhases } = useJourney();

  return (
    <div className="bg-[#180e33]/90 border border-white/15 rounded-full px-3 sm:px-5 py-1.5 flex items-center gap-1.5 sm:gap-3 shadow-xl backdrop-blur-md">
      {phaseList.map((phase, idx) => {
        const isActive = currentPhase === phase.id;
        const isCompleted = completedPhases[phase.id];
        const isUnlocked = unlockedPhases[phase.id];

        return (
          <React.Fragment key={phase.id}>
            <button
              onClick={() => isUnlocked && setCurrentPhase(phase.id)}
              disabled={!isUnlocked}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all duration-200 ${
                isActive
                  ? 'text-[#facc15] font-black scale-105'
                  : isCompleted
                  ? 'text-emerald-300 font-bold hover:text-emerald-200'
                  : isUnlocked
                  ? 'text-white/80 font-semibold hover:text-white'
                  : 'text-white/30 cursor-not-allowed'
              }`}
            >
              {/* Number Circle Badge */}
              <div
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                  isActive
                    ? 'bg-[#facc15] text-slate-950 shadow-glow-gold'
                    : isCompleted
                    ? 'bg-emerald-500 text-slate-950'
                    : isUnlocked
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-white/30'
                }`}
              >
                {isCompleted ? <Check className="w-3 h-3 stroke-[3]" /> : !isUnlocked ? <Lock className="w-2.5 h-2.5" /> : phase.num}
              </div>

              {/* Icon & Label */}
              <span className="text-xs sm:text-sm font-extrabold flex items-center gap-1">
                <span>{phase.icon}</span>
                <span className="hidden md:inline">{phase.label}</span>
              </span>
            </button>

            {/* Connecting Bar Line */}
            {idx < phaseList.length - 1 && (
              <div
                className={`w-3 sm:w-5 h-0.5 rounded-full ${
                  completedPhases[phase.id] ? 'bg-emerald-500/70' : 'bg-white/15'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
