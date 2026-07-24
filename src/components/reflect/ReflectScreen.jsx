import React, { useEffect, useState } from 'react';
import { useGame } from '../../context/GameContext';
import { useJourney } from '../../context/JourneyContext';
import { worldsList } from '../../data/worlds';
import MascotBubble from '../shared/MascotBubble';
import FractionDisplay from '../shared/FractionDisplay';
import CertificateModal from './CertificateModal';
import confetti from 'canvas-confetti';
import { Trophy, Star, Zap, Flame, RefreshCw, Home, Award } from 'lucide-react';

export default function ReflectScreen({ onOpenOnboarding }) {
  const { xp, maxStreak, worldScores, getTotalStars, resetWorldState } = useGame();
  const { resetJourney } = useJourney();
  const [showCertificate, setShowCertificate] = useState(false);

  useEffect(() => {
    // Trigger celebratory confetti burst
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
  }, []);

  // Calculate overall performance metrics across played worlds
  const playedWorlds = Object.values(worldScores);
  const totalCorrect = playedWorlds.reduce((acc, curr) => acc + (curr.correct || 0), 0);
  const totalQuestionsPlayed = playedWorlds.reduce((acc, curr) => acc + (curr.total || 0), 0);
  const overallAccuracy = totalQuestionsPlayed > 0 ? Math.round((totalCorrect / totalQuestionsPlayed) * 100) : 100;

  const totalStars = getTotalStars();

  const getMascotComment = () => {
    if (overallAccuracy >= 80) {
      return "Outstanding fair-sharing! You mastered Fractions as Division! 🍕🏆";
    } else if (overallAccuracy >= 50) {
      return "Great effort! You understand how division creates fractions! Keep practicing! 📚";
    }
    return "Good start! Try playing the worlds again to boost your score! 🌟";
  };

  const handlePlayAgain = () => {
    resetWorldState();
    resetJourney();
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-5xl mx-auto w-full h-full overflow-hidden select-none">
      {/* Mascot Speech Bubble */}
      <MascotBubble text={getMascotComment()} />

      {/* Reflect Container */}
      <div className="w-full flex-1 glass-panel rounded-3xl p-5 flex flex-col justify-between border-2 border-amber-500/40 shadow-glow-gold my-2 overflow-y-auto">
        {/* Top Trophy Header */}
        <div className="text-center my-2">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] flex items-center justify-center text-slate-950 mx-auto shadow-glow-gold animate-bounce mb-2">
            <Trophy className="w-10 h-10 stroke-[2.5]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Journey Complete!
          </h2>
          <p className="text-xs sm:text-sm font-bold text-amber-200">
            You completed all 5 phases of Fractions as Division!
          </p>
        </div>

        {/* Score Ring & Performance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center my-3">
          {/* Mastery Ring Card */}
          <div className="bg-black/40 rounded-2xl p-4 border border-white/10 text-center flex flex-col items-center justify-center">
            <span className="text-xs font-black uppercase text-amber-400 mb-1">Mastery Accuracy</span>
            <div className="relative w-28 h-28 flex items-center justify-center rounded-full border-4 border-amber-400 shadow-glow-gold my-2">
              <div className="text-center">
                <div className="text-2xl font-black text-white">{overallAccuracy}%</div>
                <FractionDisplay numerator={totalCorrect} denominator={totalQuestionsPlayed || 10} size="sm" colorClass="text-amber-300" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-1">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    s <= (overallAccuracy >= 80 ? 3 : overallAccuracy >= 50 ? 2 : 1)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-white/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Key Stats Cards */}
          <div className="md:col-span-2 grid grid-cols-3 gap-3">
            <div className="bg-white/5 rounded-2xl p-3 border border-white/10 text-center">
              <Zap className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-300">XP Earned</div>
              <div className="text-2xl font-black text-cyan-300">{xp}</div>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/10 text-center">
              <Flame className="w-6 h-6 text-amber-400 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-300">Max Streak</div>
              <div className="text-2xl font-black text-amber-300">{maxStreak}x</div>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/10 text-center">
              <Star className="w-6 h-6 text-pink-400 mx-auto mb-1 fill-pink-400" />
              <div className="text-xs font-bold text-slate-300">Total Stars</div>
              <div className="text-2xl font-black text-pink-300">{totalStars}/30</div>
            </div>
          </div>
        </div>

        {/* Per-World Scoreboard Table */}
        <div className="bg-black/30 rounded-2xl p-3 border border-white/10 my-2">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-amber-300">
              📊 World Scoreboard Breakdown
            </span>
            <button
              onClick={() => setShowCertificate(true)}
              className="px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-glow-gold hover:scale-105 transition-transform"
            >
              <Award className="w-4 h-4" />
              <span>🎓 View Official Certificate</span>
            </button>
          </div>

          <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
            {worldsList.map((world) => {
              const score = worldScores[world.id];
              return (
                <div key={world.id} className="bg-white/5 rounded-xl px-3 py-1.5 flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <span>{world.icon}</span>
                    <span className="text-white">World {world.id}: {world.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-amber-300">
                      {score ? `${score.correct}/${score.total} (${score.accuracy}%)` : 'Not played'}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-3 h-3 ${
                            s <= (score?.stars || 0)
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-white/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <button
            onClick={onOpenOnboarding}
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm flex items-center gap-2 transition-all active:scale-95"
          >
            <Home className="w-4 h-4 text-[#f5a623]" />
            <span>Home</span>
          </button>

          <button
            onClick={handlePlayAgain}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <RefreshCw className="w-5 h-5 stroke-[3]" />
            <span>Play Again 🔄</span>
          </button>
        </div>
      </div>

      {/* Official Certificate Modal */}
      <CertificateModal
        isOpen={showCertificate}
        onClose={() => setShowCertificate(false)}
      />
    </div>
  );
}
