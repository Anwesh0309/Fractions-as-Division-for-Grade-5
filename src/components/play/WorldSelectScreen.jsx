import React from 'react';
import { useGame } from '../../context/GameContext';
import { useJourney } from '../../context/JourneyContext';
import { worldsList } from '../../data/worlds';
import { Lock, Play, Star, Trophy, Sparkles } from 'lucide-react';

export default function WorldSelectScreen({ onSelectWorld }) {
  const { worldScores, getTotalStars } = useGame();
  const { completePhase, setCurrentPhase } = useJourney();

  // Check if a world is unlocked (World 1 is unlocked; World N unlocks after World N-1 is attempted)
  const isWorldUnlocked = (worldId) => {
    if (worldId === 1) return true;
    const prevScore = worldScores[worldId - 1];
    return prevScore && prevScore.total > 0;
  };

  // Check if all 10 worlds have been completed/attempted
  const all10Completed = worldsList.every(w => worldScores[w.id] && worldScores[w.id].total > 0);

  const handleFinishPlayPhase = () => {
    completePhase('play');
    setCurrentPhase('reflect');
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-5xl mx-auto w-full h-full overflow-hidden select-none z-10">
      {/* 1. Header Section matching Screenshot */}
      <div className="text-center my-2">
        <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center justify-center gap-2">
          <span>🎮</span>
          <span>Play – Choose Your World!</span>
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-slate-300 mt-1">
          Answer questions in each world. Earn stars and XP!
        </p>
      </div>

      {/* 2. 10 Worlds 5x2 Grid matching Screenshot */}
      <div className="w-full flex-1 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 my-2 overflow-y-auto px-1">
        {worldsList.map((world) => {
          const unlocked = isWorldUnlocked(world.id);
          const score = worldScores[world.id];
          const stars = score?.stars || 0;
          const [qStart, qEnd] = world.questionRange;

          return (
            <div
              key={world.id}
              onClick={() => unlocked && onSelectWorld(world.id)}
              className={`rounded-2xl p-4 flex flex-col items-center justify-between text-center relative border transition-all min-h-[150px] sm:min-h-[160px] ${
                unlocked
                  ? 'bg-[#231745]/90 border-white/20 hover:border-[#f5a623] shadow-lg cursor-pointer hover:scale-105'
                  : 'bg-[#180f33]/60 border-white/5 opacity-50 cursor-not-allowed'
              }`}
            >
              {/* Lock Badge if Locked */}
              {!unlocked && (
                <div className="absolute top-2.5 right-2.5 text-white/40">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              )}

              {/* Icon & Title */}
              <div className="flex flex-col items-center">
                <div className="text-3xl sm:text-4xl mb-1.5">{world.icon}</div>
                <h4 className="text-xs sm:text-sm font-black text-white leading-tight">
                  {world.name}
                </h4>
                <div className="text-[11px] font-semibold text-slate-400 mt-0.5">
                  Questions {qStart}–{qEnd}
                </div>
              </div>

              {/* Play CTA or Locked Status */}
              <div className="mt-3 w-full flex items-center justify-center">
                {unlocked ? (
                  <button className="px-5 py-1.5 rounded-full bg-[#ec4899] hover:bg-[#db2777] text-white font-black text-xs flex items-center gap-1 shadow-glow-pink transition-transform active:scale-95">
                    <span>►</span>
                    <span>PLAY</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1 text-[10px] font-bold text-white/30 uppercase tracking-wider">
                    <span>Locked</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Conditional Reflect Phase Button (ONLY SHOWN WHEN ALL 10 WORLDS ARE COMPLETED) */}
      {all10Completed && (
        <div className="w-full flex justify-center mt-2 animate-fade-in">
          <button
            onClick={handleFinishPlayPhase}
            className="py-3 px-8 rounded-full bg-gradient-to-r from-amber-400 via-[#f5a623] to-pink-500 text-slate-950 font-black text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Trophy className="w-5 h-5 stroke-[2.5]" />
            <span>🏆 All 10 Worlds Complete! Go to Reflect Phase ➔</span>
          </button>
        </div>
      )}
    </div>
  );
}
