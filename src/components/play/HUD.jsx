import React from 'react';
import { useGame } from '../../context/GameContext';
import { Heart, Star, Flame, Zap } from 'lucide-react';

export default function HUD({ questionIndex, totalQuestions, worldName }) {
  const { xp, hearts, streak, getTotalStars } = useGame();

  return (
    <div className="w-full bg-[#150b28]/90 border-b border-white/10 px-4 py-2 flex items-center justify-between z-30 shrink-0 select-none">
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-3">
        {/* World Name Pill */}
        <div className="px-3 py-1 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-300 text-xs font-black uppercase tracking-wider">
          {worldName || "World 1"}
        </div>

        {/* Question Progress */}
        <div className="flex items-center gap-2 flex-1 max-w-xs mx-2">
          <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] transition-all duration-300"
              style={{ width: `${((questionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
          <span className="text-xs font-bold text-slate-300 shrink-0">
            {questionIndex + 1}/{totalQuestions}
          </span>
        </div>

        {/* Game Stats: Stars, Lives, Streak, XP */}
        <div className="flex items-center gap-3">
          {/* Hearts / Lives */}
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((h) => (
              <Heart
                key={h}
                className={`w-4 h-4 transition-transform ${
                  h <= hearts
                    ? 'text-rose-500 fill-rose-500 scale-110'
                    : 'text-white/20 fill-white/10'
                }`}
              />
            ))}
          </div>

          {/* Streak */}
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-black">
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{streak}x</span>
          </div>

          {/* XP */}
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-black">
            <Zap className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
            <span>{xp} XP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
