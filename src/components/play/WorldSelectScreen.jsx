import React from 'react';
import { useGame } from '../../context/GameContext';
import { useJourney } from '../../context/JourneyContext';
import { worldsList } from '../../data/worlds';
import { Lock, Play, Star, Sparkles, Trophy } from 'lucide-react';

export default function WorldSelectScreen({ onSelectWorld }) {
  const { worldScores, getTotalStars } = useGame();
  const { completePhase, setCurrentPhase } = useJourney();

  const isWorldUnlocked = (worldId) => {
    if (worldId === 1) return true;
    const prevScore = worldScores[worldId - 1];
    return prevScore && prevScore.total > 0;
  };

  const handleFinishAllWorlds = () => {
    completePhase('play');
    setCurrentPhase('reflect');
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-6xl mx-auto w-full h-full overflow-hidden select-none">
      {/* Header Banner */}
      <div className="w-full flex items-center justify-between my-2 shrink-0">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
            <span>🎮 Play — Choose Your World!</span>
          </h2>
          <p className="text-xs sm:text-sm font-bold text-amber-200">
            Answer questions in each world to earn stars, XP, and unlock the Castle!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300 font-black text-sm flex items-center gap-1.5">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>{getTotalStars()}/30 Stars</span>
          </div>
          <button
            onClick={handleFinishAllWorlds}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-black text-xs sm:text-sm hover:scale-105 transition-all shadow-glow-pink"
          >
            🏆 Go to Reflect
          </button>
        </div>
      </div>

      {/* 10 Worlds 5x2 Grid */}
      <div className="w-full flex-1 grid grid-cols-2 sm:grid-cols-5 gap-3 my-2 overflow-y-auto pr-1">
        {worldsList.map((world) => {
          const unlocked = isWorldUnlocked(world.id);
          const score = worldScores[world.id];
          const stars = score?.stars || 0;

          return (
            <div
              key={world.id}
              onClick={() => unlocked && onSelectWorld(world.id)}
              className={`rounded-2xl p-3 flex flex-col justify-between border-2 transition-all relative overflow-hidden ${
                unlocked
                  ? 'glass-card-interactive border-white/20 hover:border-[#f5a623] cursor-pointer'
                  : 'bg-white/5 border-white/5 opacity-50 cursor-not-allowed'
              }`}
            >
              {/* Lock Badge if Locked */}
              {!unlocked && (
                <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white/50">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              )}

              {/* Icon & Title */}
              <div>
                <div className="text-3xl mb-1">{world.icon}</div>
                <div className="text-xs font-black uppercase tracking-wider text-amber-400">
                  World {world.id}
                </div>
                <h4 className="text-sm font-black text-white leading-snug line-clamp-1">
                  {world.name}
                </h4>
                <div className="text-[11px] font-bold text-slate-300 line-clamp-1 mt-0.5">
                  {world.focus}
                </div>
              </div>

              {/* Bottom Stars & Play CTA */}
              <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-3 h-3 ${
                        s <= stars
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>

                {unlocked ? (
                  <button className="px-3 py-1 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-xs flex items-center gap-1 shadow-glow-pink hover:scale-105 active:scale-95">
                    <Play className="w-3 h-3 fill-white" />
                    <span>PLAY</span>
                  </button>
                ) : (
                  <span className="text-[10px] font-bold text-white/40 uppercase">Locked</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
