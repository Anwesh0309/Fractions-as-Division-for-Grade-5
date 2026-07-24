import React, { useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { useJourney } from '../../context/JourneyContext';
import { worldsList } from '../../data/worlds';
import { Lock, Trophy } from 'lucide-react';
import { speakText, stopAudio } from '../../utils/audio';

export default function WorldSelectScreen({ onSelectWorld }) {
  const { worldScores } = useGame();
  const { completePhase } = useJourney();

  useEffect(() => {
    stopAudio();
    speakText("Now you have entered in the worlds zone. Here you will find 10 different worlds with 10 different questions!");
    return () => {
      stopAudio();
    };
  }, []);

  const isWorldUnlocked = (worldId) => {
    if (worldId === 1) return true;
    const prevScore = worldScores[worldId - 1];
    return prevScore && prevScore.correct >= 4;
  };

  const all10Completed = worldsList.every(w => worldScores[w.id] && worldScores[w.id].correct >= 4);

  const handleFinishPlayPhase = () => {
    stopAudio();
    completePhase('play');
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-4xl mx-auto w-full h-full overflow-hidden select-none z-10">
      {/* Header Section */}
      <div className="text-center my-2">
        <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center justify-center gap-2">
          <span>🎮</span>
          <span>Practice – Choose Your World!</span>
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-slate-300 mt-1">
          Answer questions in each world. Earn stars and XP!
        </p>
      </div>

      {/* 10 World Boxes Grid */}
      <div className="w-full flex-1 grid grid-cols-2 sm:grid-cols-5 gap-3 my-2 overflow-y-auto px-1 items-center">
        {worldsList.map((world) => {
          const unlocked = isWorldUnlocked(world.id);
          const [qStart, qEnd] = world.questionRange;

          return (
            <div
              key={world.id}
              onClick={() => {
                if (unlocked) {
                  stopAudio();
                  onSelectWorld(world.id);
                }
              }}
              className={`w-full aspect-[4/3.8] rounded-2xl p-3 flex flex-col items-center justify-between text-center relative border transition-all shadow-xl ${
                unlocked
                  ? 'bg-[#231745]/90 border-white/20 hover:border-[#f5a623] cursor-pointer hover:scale-105'
                  : 'bg-[#180f33]/60 border-white/5 opacity-50 cursor-not-allowed'
              }`}
            >
              {!unlocked && (
                <div className="absolute top-2 right-2 text-white/40">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              )}

              <div className="text-2xl sm:text-3xl mt-0.5">{world.icon}</div>

              <div className="flex flex-col items-center my-0.5">
                <h4 className="text-xs sm:text-sm font-black text-white leading-tight line-clamp-1">
                  {world.name}
                </h4>
                <div className="text-[10px] font-semibold text-slate-400 mt-0.5">
                  Questions {qStart}–{qEnd}
                </div>
              </div>

              <div className="w-full flex items-center justify-center mb-0.5">
                {unlocked ? (
                  <button className="px-4 py-1 rounded-full bg-[#ec4899] hover:bg-[#db2777] text-white font-black text-[11px] flex items-center gap-1 shadow-glow-pink transition-transform active:scale-95 cursor-pointer">
                    <span>►</span>
                    <span>PRACTICE</span>
                  </button>
                ) : (
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-wider">
                    Locked
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Instant Single-Click Reflect Phase CTA Button */}
      {all10Completed && (
        <div className="w-full flex justify-center my-2 animate-fade-in">
          <button
            onClick={handleFinishPlayPhase}
            className="py-3 px-8 rounded-full bg-gradient-to-r from-amber-400 via-[#f5a623] to-pink-500 text-slate-950 font-black text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Trophy className="w-5 h-5 stroke-[2.5]" />
            <span>🏆 All 10 Worlds Complete! Go to Reflect Phase ➔</span>
          </button>
        </div>
      )}
    </div>
  );
}
