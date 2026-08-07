import React, { useState, useEffect } from 'react';
import FractionDisplay from '../../shared/FractionDisplay';
import { divideToFraction, randInt } from '../../../engine/fractionMath';
import { simulateStations } from '../../../data/simulateContent';
import { RefreshCw } from 'lucide-react';

export default function FractionSliderStation({ questionIndex = 0, onAnswerSubmit }) {
  const stationData = simulateStations[2];
  const qConfig = stationData.questions[questionIndex] || stationData.questions[0];

  const [dividend, setDividend] = useState(qConfig.initDividend);
  const [divisor, setDivisor] = useState(qConfig.initDivisor);

  useEffect(() => {
    setDividend(qConfig.initDividend);
    setDivisor(qConfig.initDivisor);
  }, [questionIndex]);

  const res = divideToFraction(dividend, divisor);
  const targetRes = divideToFraction(qConfig.targetDividend, qConfig.targetDivisor);

  const handleNewNumber = () => {
    setDividend(randInt(4, 15));
    setDivisor(randInt(2, 8));
  };

  const handleSubmit = () => {
    const isCorrect = dividend === qConfig.targetDividend && divisor === qConfig.targetDivisor;
    if (onAnswerSubmit) {
      if (isCorrect) {
        onAnswerSubmit({
          isCorrect: true,
          title: "Correct! 🎉",
          explanationSteps: [
            `Division: ${qConfig.targetDividend} ÷ ${qConfig.targetDivisor}`,
            `Fraction form: ${qConfig.targetDividend}/${qConfig.targetDivisor}`,
            `Simplified: ${targetRes.numerator}/${targetRes.denominator}`,
            targetRes.isMixed ? `Mixed number: ${targetRes.whole} ${targetRes.remainderNumerator}/${targetRes.remainderDenominator}` : `Whole number: ${targetRes.whole}`
          ],
          correctAnswer: targetRes.isMixed ? `${targetRes.whole} ${targetRes.remainderNumerator}/${targetRes.remainderDenominator}` : `${targetRes.numerator}/${targetRes.denominator}`
        });
      } else {
        onAnswerSubmit({
          isCorrect: false,
          title: "Not quite!",
          explanationSteps: [
            `Target: ${qConfig.targetDividend} ÷ ${qConfig.targetDivisor}`,
            `Adjust the sliders to set dividend=${qConfig.targetDividend} and divisor=${qConfig.targetDivisor}!`
          ]
        });
      }
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-2 max-w-2xl mx-auto overflow-hidden">
      {/* Question Label */}
      <div className="text-xs sm:text-sm uppercase font-black text-[#facc15] tracking-wider drop-shadow">
        📐 {qConfig.label}
      </div>

      {/* Dual Sliders */}
      <div className="w-full grid grid-cols-2 gap-4 bg-black/50 p-3 rounded-2xl border-2 border-white/15">
        <div>
          <label className="text-xs sm:text-sm uppercase font-black text-[#facc15] flex justify-between">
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
          <label className="text-xs sm:text-sm uppercase font-black text-cyan-300 flex justify-between">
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
      <div className="w-full bg-[#140b28] p-4 rounded-2xl border-2 border-white/20 text-center flex flex-col items-center justify-center shadow-inner">
        <div className="text-3xl sm:text-4xl font-black text-white flex items-center justify-center gap-4">
          <span>{dividend} ÷ {divisor}</span>
          <span className="text-amber-400 font-black">=</span>
          <FractionDisplay numerator={dividend} denominator={divisor} size="xl" colorClass="text-[#facc15]" />
          <span className="text-emerald-400 font-black">=</span>
          <FractionDisplay whole={res.whole} numerator={res.remainderNumerator} denominator={res.remainderDenominator} size="xl" colorClass="text-emerald-400" />
        </div>
      </div>

      {/* Bottom Status Chip & Action Controls */}
      <div className="w-full bg-black/50 border-2 border-white/15 rounded-2xl p-2.5 flex items-center justify-between">
        <div className="px-3 py-1.5 rounded-full border-2 text-xs sm:text-sm font-black bg-amber-500/20 border-amber-400 text-amber-300 flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <span>Target Goal: {qConfig.targetDividend} ÷ {qConfig.targetDivisor}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleNewNumber}
            className="px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-black flex items-center gap-1 transition-colors border border-white/10"
          >
            <RefreshCw className="w-4 h-4 stroke-[2.5]" />
            <span>Reset</span>
          </button>
          <button
            onClick={handleSubmit}
            className="px-5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 text-slate-950 text-xs sm:text-sm font-black hover:brightness-110 shadow-lg transition-all active:scale-95 border border-emerald-200"
          >
            Check Answer
          </button>
        </div>
      </div>
    </div>
  );
}
