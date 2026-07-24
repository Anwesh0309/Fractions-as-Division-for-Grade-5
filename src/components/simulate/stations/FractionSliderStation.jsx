import React, { useState, useEffect } from 'react';
import FractionDisplay from '../../shared/FractionDisplay';
import { divideToFraction, randInt } from '../../../engine/fractionMath';
import { simulateStations } from '../../../data/simulateContent';
import { Sparkles, RefreshCw } from 'lucide-react';

export default function FractionSliderStation({ questionIndex = 0, onAnswerSubmit }) {
  const stationData = simulateStations[2];
  const qConfig = stationData.questions[questionIndex] || stationData.questions[0];

  const [dividend, setDividend] = useState(qConfig.dividend);
  const [divisor, setDivisor] = useState(qConfig.divisor);

  useEffect(() => {
    setDividend(qConfig.dividend);
    setDivisor(qConfig.divisor);
  }, [questionIndex]);

  const res = divideToFraction(dividend, divisor);

  const handleNewNumber = () => {
    setDividend(randInt(4, 15));
    setDivisor(randInt(2, 8));
  };

  const getStatusChip = () => {
    if (res.rawNumerator !== res.numerator && res.rawDenominator !== res.denominator) {
      return { text: "⚠️ Simplify further!", color: "bg-amber-500/20 border-amber-400 text-amber-300", dot: "bg-amber-400" };
    }
    if (res.isMixed) {
      return { text: "✨ Express as a mixed number!", color: "bg-amber-500/20 border-amber-400 text-[#facc15]", dot: "bg-[#facc15]" };
    }
    return { text: "✅ Already in simplest form!", color: "bg-emerald-500/20 border-emerald-400 text-emerald-300", dot: "bg-emerald-400" };
  };

  const status = getStatusChip();

  const handleSubmit = () => {
    if (onAnswerSubmit) {
      onAnswerSubmit({
        isCorrect: true,
        title: "Correct! 🎉",
        explanationSteps: [
          `Division: ${dividend} ÷ ${divisor}`,
          `Fraction form: ${dividend}/${divisor}`,
          `Simplified: ${res.numerator}/${res.denominator}`,
          res.isMixed ? `Mixed number: ${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}` : `Whole number: ${res.whole}`
        ],
        correctAnswer: res.isMixed ? `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}` : `${res.numerator}/${res.denominator}`
      });
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-3 max-w-2xl mx-auto">
      {/* Question Label */}
      <div className="text-xs uppercase font-extrabold text-[#facc15] tracking-wider">
        {qConfig.label}
      </div>

      {/* Dual Sliders matching Screenshot 3 */}
      <div className="w-full grid grid-cols-2 gap-4 bg-black/40 p-3.5 rounded-2xl border border-white/10">
        <div>
          <label className="text-xs uppercase font-extrabold text-[#facc15] flex justify-between">
            <span>Dividend (a): {dividend}</span>
          </label>
          <input
            type="range"
            min="1"
            max="15"
            value={dividend}
            onChange={(e) => setDividend(parseInt(e.target.value))}
            className="w-full accent-[#f5a623] cursor-pointer mt-1"
          />
        </div>
        <div>
          <label className="text-xs uppercase font-extrabold text-cyan-300 flex justify-between">
            <span>Divisor (b): {divisor}</span>
          </label>
          <input
            type="range"
            min="2"
            max="8"
            value={divisor}
            onChange={(e) => setDivisor(parseInt(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer mt-1"
          />
        </div>
      </div>

      {/* Live Fraction Display */}
      <div className="w-full bg-[#140b28] p-5 rounded-2xl border border-white/15 text-center flex flex-col items-center justify-center min-h-[140px] shadow-inner">
        <div className="text-3xl sm:text-4xl font-black text-white flex items-center justify-center gap-4">
          <span>{dividend} ÷ {divisor}</span>
          <span className="text-amber-400 font-bold">=</span>
          <FractionDisplay numerator={dividend} denominator={divisor} size="xl" colorClass="text-[#facc15]" />
          <span className="text-emerald-400 font-bold">=</span>
          <FractionDisplay whole={res.whole} numerator={res.remainderNumerator} denominator={res.remainderDenominator} size="xl" colorClass="text-emerald-400" />
        </div>
      </div>

      {/* Bottom Status Chip & Action Controls matching Screenshot 3 */}
      <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-2.5 flex items-center justify-between">
        <div className={`px-3 py-1 rounded-full border text-xs font-black flex items-center gap-1.5 ${status.color}`}>
          <span className={`w-2 h-2 rounded-full ${status.dot} animate-pulse`} />
          <span>{status.text}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleNewNumber}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>New Number</span>
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-xs font-black hover:brightness-110 shadow-md transition-all active:scale-95"
          >
            Check Answer
          </button>
        </div>
      </div>
    </div>
  );
}
