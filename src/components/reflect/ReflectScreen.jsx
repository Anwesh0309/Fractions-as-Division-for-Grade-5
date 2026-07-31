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

      {/* Main Vertical Reflect Card matching Screenshot 1:1 */}
      <div className="w-full glass-panel bg-[#1c1238]/95 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-7 flex flex-col items-center justify-between text-center shadow-2xl space-y-3 relative overflow-hidden my-auto max-h-[90vh] overflow-y-auto">
        {/* Top Trophy Icon */}
        <div className="text-4xl">🏆</div>

        {/* Header Title & Subtitle */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            Journey Complete!
          </h2>
          <p className="text-xs font-semibold text-slate-300 mt-0.5">
            You finished all 5 phases!
          </p>
        </div>

        {/* Central Mastery Ring Circle matching Screenshot */}
        <div className="relative w-28 h-28 rounded-full border-4 border-amber-400 flex flex-col items-center justify-center shadow-glow-gold my-1 bg-black/30">
          <span className="text-3xl font-black text-[#facc15]">{overallAccuracy}%</span>
          <span className="text-xs font-mono font-bold text-slate-300">{totalCorrect}/{totalQuestionsPlayed || 10}</span>
        </div>

        {/* Star Rating (3 Stars) */}
        <div className="flex items-center justify-center gap-1.5 my-1">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`w-5 h-5 ${
                s <= (overallAccuracy >= 80 ? 3 : overallAccuracy >= 50 ? 2 : 1)
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-white/20'
              }`}
            />
          ))}
        </div>

        {/* 3 Stat Tiles Row matching Screenshot */}
        <div className="grid grid-cols-3 gap-2.5 w-full my-1">
          <div className="bg-[#241747]/90 border border-white/10 rounded-xl p-2.5 flex flex-col items-center justify-center">
            <span className="text-sm font-black text-cyan-300">{xp || 30}</span>
            <span className="text-[10px] font-bold text-slate-400">XP Earned</span>
          </div>
          <div className="bg-[#241747]/90 border border-white/10 rounded-xl p-2.5 flex flex-col items-center justify-center">
            <span className="text-sm font-black text-amber-400 flex items-center gap-0.5">
              <span>🔥</span>
              <span>{maxStreak || 1}</span>
            </span>
            <span className="text-[10px] font-bold text-slate-400">Max Streak</span>
          </div>
          <div className="bg-[#241747]/90 border border-white/10 rounded-xl p-2.5 flex flex-col items-center justify-center">
            <span className="text-sm font-black text-pink-300">1/3</span>
            <span className="text-[10px] font-bold text-slate-400">Teaching</span>
          </div>
        </div>

        {/* Per-World Score Rows matching Screenshot */}
        <div className="w-full bg-black/30 rounded-xl p-2.5 border border-white/10 space-y-1.5 text-xs font-bold text-slate-300 my-1">
          {worldsList.slice(0, 3).map((world) => {
            const score = worldScores[world.id];
            return (
              <div key={world.id} className="flex items-center justify-between px-2">
                <div className="flex items-center gap-1.5">
                  <span>{world.icon}</span>
                  <span>{score ? score.correct : 0}/8</span>
                </div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-3 h-3 ${
                        s <= (score?.stars || 0) ? 'text-amber-400 fill-amber-400' : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mascot Speech Bubble matching Screenshot */}
        <div className="flex items-center justify-center gap-2.5 bg-white text-slate-900 px-4 py-2 rounded-2xl border-2 border-amber-400 shadow-lg my-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] flex items-center justify-center text-lg shrink-0">
            🦁
          </div>
          <p className="text-xs font-black text-slate-900 leading-tight">
            {getMascotComment()}
          </p>
        </div>

        {/* Official Certificate Launcher Button */}
        <button
          onClick={() => setShowCertificate(true)}
          className="w-full py-2 px-4 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black flex items-center justify-center gap-1.5 hover:bg-amber-500/30 transition-all"
        >
          <Award className="w-4 h-4" />
          <span>🎓 View Official Certificate</span>
        </button>

        {/* Bottom 2 Action Buttons Row matching Screenshot */}
        <div className="grid grid-cols-2 gap-3 w-full pt-1">
          <button
            onClick={handlePlayAgain}
            className="py-3 px-4 rounded-2xl bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 font-black text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4 stroke-[3]" />
            <span>Play Again</span>
          </button>

          <button
            onClick={() => setCurrentPhase('intro')}
            className="py-3 px-4 rounded-2xl bg-white text-slate-950 font-black text-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95"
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
