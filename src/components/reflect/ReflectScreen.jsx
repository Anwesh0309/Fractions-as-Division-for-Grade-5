import React, { useEffect, useState } from 'react';
import { useGame } from '../../context/GameContext';
import { useJourney } from '../../context/JourneyContext';
import { worldsList } from '../../data/worlds';
import MascotBubble from '../shared/MascotBubble';
import CertificateModal from './CertificateModal';
import confetti from 'canvas-confetti';
import { Trophy, Star, Flame, Zap, RefreshCw, Home, Award, X } from 'lucide-react';
import { speakText, stopAudio } from '../../utils/audio';

export default function ReflectScreen({ onOpenOnboarding }) {
  const { xp, maxStreak, worldScores, getTotalStars, resetWorldState } = useGame();
  const { resetJourney, setCurrentPhase } = useJourney();
  const [showCertificate, setShowCertificate] = useState(false);

  // Calculate overall performance metrics
  const playedWorlds = Object.values(worldScores);
  const totalCorrect = playedWorlds.reduce((acc, curr) => acc + (curr.correct || 0), 0);
  const totalQuestionsPlayed = playedWorlds.reduce((acc, curr) => acc + (curr.total || 0), 0);
  const overallAccuracy = totalQuestionsPlayed > 0 ? Math.round((totalCorrect / totalQuestionsPlayed) * 100) : 80;

  const totalStars = getTotalStars();

  const getMascotComment = () => {
    if (overallAccuracy >= 80) {
      return "Outstanding fair-sharing! You mastered Fractions as Division!";
    } else if (overallAccuracy >= 50) {
      return "Good start! Try again to improve!";
    }
    return "Good start! Try again to improve!";
  };

  useEffect(() => {
    stopAudio();
    speakText("Journey Complete!");
    // Trigger celebratory confetti particle burst
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
    return () => stopAudio();
  }, []);

  const handlePlayAgain = () => {
    resetWorldState();
    resetJourney();
    setCurrentPhase('intro');
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-4 py-2 max-w-lg mx-auto w-full h-full overflow-hidden select-none z-10 relative">
      {/* Top Right Close Button matching Screenshot */}
      <div className="absolute top-2 right-2 z-30">
        <button
          onClick={() => setCurrentPhase('intro')}
          className="w-8 h-8 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center font-black shadow-md hover:scale-105 active:scale-95 transition-all"
          title="Close"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>
      </div>

      {/* Main Vertical Reflect Card */}
      <div className="w-full glass-panel bg-[#1c1238]/95 border-2 border-amber-400/50 rounded-3xl p-5 sm:p-6 flex flex-col items-center justify-between text-center shadow-2xl relative overflow-hidden my-auto">
        {/* Top Trophy Icon */}
        <div className="text-4xl sm:text-5xl my-0.5">🏆</div>

        {/* Header Title & Subtitle */}
        <div className="my-0.5">
          <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight drop-shadow">
            Journey Complete!
          </h2>
          <p className="text-xs sm:text-sm font-black text-amber-300 mt-0.5">
            You completed all 5 learning phases!
          </p>
        </div>

        {/* Central Mastery Ring Circle */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-amber-400 flex flex-col items-center justify-center shadow-glow-gold my-1 bg-black/40">
          <span className="text-2xl sm:text-3xl font-black text-[#facc15]">{overallAccuracy}%</span>
          <span className="text-xs font-mono font-black text-white">{totalCorrect}/{totalQuestionsPlayed || 10}</span>
        </div>

        {/* Star Rating (3 Stars) */}
        <div className="flex items-center justify-center gap-1.5 my-0.5">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`w-5 h-5 sm:w-6 sm:h-6 ${
                s <= (overallAccuracy >= 80 ? 3 : overallAccuracy >= 50 ? 2 : 1)
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-white/20'
              }`}
            />
          ))}
        </div>

        {/* 3 Stat Tiles Row */}
        <div className="grid grid-cols-3 gap-2.5 w-full my-1">
          <div className="bg-[#241747]/90 border border-white/15 rounded-xl p-2 flex flex-col items-center justify-center">
            <span className="text-base sm:text-lg font-black text-cyan-300">{xp || 30}</span>
            <span className="text-[11px] font-black text-white">XP Earned</span>
          </div>
          <div className="bg-[#241747]/90 border border-white/15 rounded-xl p-2 flex flex-col items-center justify-center">
            <span className="text-base sm:text-lg font-black text-amber-400 flex items-center gap-0.5">
              <span>🔥</span>
              <span>{maxStreak || 1}</span>
            </span>
            <span className="text-[11px] font-black text-white">Max Streak</span>
          </div>
          <div className="bg-[#241747]/90 border border-white/15 rounded-xl p-2 flex flex-col items-center justify-center">
            <span className="text-base sm:text-lg font-black text-pink-300">100%</span>
            <span className="text-[11px] font-black text-white">Mastery</span>
          </div>
        </div>

        {/* Per-World Score Rows */}
        <div className="w-full bg-black/40 rounded-xl p-2 border border-white/15 space-y-1 text-xs sm:text-sm font-black text-white my-1">
          {worldsList.slice(0, 3).map((world) => {
            const score = worldScores[world.id];
            return (
              <div key={world.id} className="flex items-center justify-between px-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">{world.icon}</span>
                  <span className="font-black text-white">{world.name}:</span>
                  <span className="text-amber-300">{score ? score.correct : 0}/8</span>
                </div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${
                        s <= (score?.stars || 0) ? 'text-amber-400 fill-amber-400' : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mascot Speech Bubble */}
        <div className="flex items-center justify-center gap-2.5 bg-white text-slate-950 px-4 py-1.5 rounded-2xl border-2 border-amber-400 shadow-lg my-1">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] flex items-center justify-center text-base shrink-0">
            🦁
          </div>
          <p className="text-xs sm:text-sm font-black text-slate-950 leading-tight">
            {getMascotComment()}
          </p>
        </div>

        {/* Official Certificate Launcher Button */}
        <button
          onClick={() => setShowCertificate(true)}
          className="w-full py-2 px-4 rounded-xl bg-amber-500/20 border-2 border-amber-400 text-amber-300 text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 hover:bg-amber-500/30 transition-all cursor-pointer my-0.5"
        >
          <Award className="w-4 h-4 stroke-[2.5]" />
          <span>🎓 View Official Certificate</span>
        </button>

        {/* Bottom 2 Action Buttons Row */}
        <div className="grid grid-cols-2 gap-3 w-full pt-1">
          <button
            onClick={handlePlayAgain}
            className="py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 font-black text-xs sm:text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 stroke-[3]" />
            <span>Play Again</span>
          </button>

          <button
            onClick={() => setCurrentPhase('intro')}
            className="py-2.5 px-4 rounded-2xl bg-white text-slate-950 font-black text-xs sm:text-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
          >
            <span>🏡</span>
            <span>Home</span>
          </button>
        </div>
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={showCertificate}
        onClose={() => setShowCertificate(false)}
      />
    </div>
  );
}
