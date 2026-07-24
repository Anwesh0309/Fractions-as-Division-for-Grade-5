import React from 'react';
import { useGame } from '../../context/GameContext';
import { Heart, Star, Flame, Map } from 'lucide-react';

export default function HUD({ questionIndex, totalQuestions, worldName, starsCount = 0, onBackToWorlds }) {
  const { hearts, streak } = useGame();
  const progressPercent = Math.round((questionIndex / totalQuestions) * 100);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-2 mb-2 select-none">
      {/* 1. Header Row: Back to World List button + Centered World Name Pill */}
      <div className="w-full flex items-center justify-between px-2">
        {/* Back to World List button */}
        {onBackToWorlds && (
          <button
            onClick={onBackToWorlds}
            className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-black flex items-center gap-1.5 shadow-md transition-all active:scale-95"
            title="Return to World Selection List"
          >
            <Map className="w-3.5 h-3.5 text-amber-400" />
            <span>🗺️ World List</span>
          </button>
        )}

        {/* Centered World Name Pill Badge */}
        <div className="px-4 py-1 rounded-full bg-[#231745] border border-white/15 text-[#ffcf4d] text-xs font-black shadow-md flex items-center gap-1.5 mx-auto">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span>{worldName || "Pizza Parlour"}</span>
        </div>

        {/* Empty placeholder for alignment balance */}
        <div className="w-20 hidden sm:block" />
      </div>

      {/* 2. HUD Row: Stars on Left, Hearts in Center, Streak on Right */}
      <div className="w-full flex items-center justify-between px-4 py-1">
        {/* Left: Star Icon + Count */}
        <div className="flex items-center gap-1 text-amber-400 font-black text-sm">
          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>{starsCount}</span>
        </div>

        {/* Center: 3 Red Hearts */}
        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map((h) => (
            <Heart
              key={h}
              className={`w-5 h-5 transition-transform ${
                h <= hearts
                  ? 'text-rose-500 fill-rose-500 scale-110'
                  : 'text-white/20 fill-white/10'
              }`}
            />
          ))}
        </div>

        {/* Right: Flame Icon + Streak Multiplier */}
        <div className="flex items-center gap-1 text-amber-400 font-black text-sm">
          <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>{streak}x</span>
        </div>
      </div>

      {/* 3. Question Progress Line Bar */}
      <div className="w-full flex flex-col gap-1">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-300 px-0.5">
          <span>Question {questionIndex + 1}/{totalQuestions}</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] transition-all duration-300"
            style={{ width: `${((questionIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
