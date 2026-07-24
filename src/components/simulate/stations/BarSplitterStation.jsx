import React, { useState, useEffect } from 'react';
import FractionDisplay from '../../shared/FractionDisplay';
import { divideToFraction, randInt } from '../../../engine/fractionMath';
import { simulateStations } from '../../../data/simulateContent';
import { Sparkles, RefreshCw } from 'lucide-react';

export default function BarSplitterStation({ questionIndex = 0, onAnswerSubmit }) {
  const stationData = simulateStations[0];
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
    setDividend(randInt(3, 12));
    setDivisor(randInt(2, 6));
  };

  const handleSubmit = () => {
    const isCorrect = dividend === qConfig.targetDividend && divisor === qConfig.targetDivisor;
    if (onAnswerSubmit) {
      if (isCorrect) {
        onAnswerSubmit({
          isCorrect: true,
          title: "Correct! 🎉",
          explanationSteps: [
            `${qConfig.targetDividend} whole bar units divided into ${qConfig.targetDivisor} equal parts:`,
            `${qConfig.targetDividend} ÷ ${qConfig.targetDivisor} = ${targetRes.numerator}/${targetRes.denominator} = ${targetRes.whole} ${targetRes.remainderNumerator}/${targetRes.remainderDenominator}`
          ],
          correctAnswer: `${targetRes.whole} ${targetRes.remainderNumerator}/${targetRes.remainderDenominator}`
        });
      } else {
        onAnswerSubmit({
          isCorrect: false,
          title: "Not quite!",
          explanationSteps: [
            `Target: ${qConfig.targetDividend} ÷ ${qConfig.targetDivisor}`,
            `Set dividend to ${qConfig.targetDividend} and divisor to ${qConfig.targetDivisor}!`
          ]
        });
      }
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-3 max-w-2xl mx-auto">
      {/* Question Subtitle / Label */}
      <div className="text-xs uppercase font-extrabold text-[#facc15] tracking-wider">
        {qConfig.label}
      </div>

      {/* Sliders Container */}
      <div className="w-full grid grid-cols-2 gap-4 bg-black/40 p-3.5 rounded-2xl border border-white/10">
        <div>
          <label className="text-xs uppercase font-extrabold text-[#facc15] flex justify-between">
            <span>Dividend (Bar Length): {dividend}</span>
          </label>
          <input
            type="range"
            min="3"
            max="12"
            value={dividend}
            onChange={(e) => setDividend(parseInt(e.target.value))}
            className="w-full accent-[#f5a623] cursor-pointer mt-1"
          />
        </div>
        <div>
          <label className="text-xs uppercase font-extrabold text-cyan-300 flex justify-between">
            <span>Divisor (Partitions): {divisor}</span>
          </label>
          <input
            type="range"
            min="2"
            max="6"
            value={divisor}
            onChange={(e) => setDivisor(parseInt(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer mt-1"
          />
        </div>
      </div>

      {/* Visual Bar Splitter Area */}
      <div className="w-full bg-[#140b28] p-4 rounded-2xl border border-white/15 text-center flex flex-col items-center justify-center min-h-[140px] shadow-inner">
        <div className="text-xs font-black text-slate-300 mb-2">
          {dividend} Whole Bar Units Partitioned into {divisor} Equal Parts:
        </div>

        <div className="w-full max-w-lg grid grid-cols-4 gap-2 my-2">
          {Array.from({ length: divisor }).map((_, idx) => (
            <div
              key={idx}
              className="bg-amber-500/20 border-2 border-amber-400 rounded-xl p-2 flex flex-col items-center justify-center shadow-md"
            >
              <span className="text-[10px] text-amber-200 font-bold mb-0.5">Part {idx + 1}</span>
              <FractionDisplay numerator={dividend} denominator={divisor} size="sm" colorClass="text-[#facc15]" />
            </div>
          ))}
        </div>

        <div className="mt-2 text-xl sm:text-2xl font-black text-white flex items-center gap-3">
          <span>{dividend} ÷ {divisor} =</span>
          <FractionDisplay numerator={dividend} denominator={divisor} size="md" colorClass="text-[#facc15]" />
          <span>=</span>
          <FractionDisplay whole={res.whole} numerator={res.remainderNumerator} denominator={res.remainderDenominator} size="md" colorClass="text-emerald-400" />
        </div>
      </div>

      {/* Bottom Status Chip & Action Controls */}
      <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-2.5 flex items-center justify-between">
        <div className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span>Target: {qConfig.targetDividend} ÷ {qConfig.targetDivisor}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleNewNumber}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset</span>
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
