import React, { useState } from 'react';
import FractionDisplay from '../../shared/FractionDisplay';
import { divideToFraction, randInt } from '../../../engine/fractionMath';
import { Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function BarSplitterStation({ onAnswerSubmit }) {
  const [dividend, setDividend] = useState(7);
  const [divisor, setDivisor] = useState(4);

  const res = divideToFraction(dividend, divisor);

  const handleNewNumber = () => {
    setDividend(randInt(5, 12));
    setDivisor(randInt(2, 6));
  };

  const handleSubmit = () => {
    if (onAnswerSubmit) {
      onAnswerSubmit({
        isCorrect: true,
        title: "Bar Model Splitter Verified!",
        explanationSteps: [
          `Total bar length: ${dividend} whole units`,
          `Divided into ${divisor} equal parts`,
          `Each equal part = ${dividend} ÷ ${divisor} = ${res.numerator}/${res.denominator} = ${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}`
        ],
        correctAnswer: `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}`
      });
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-4 max-w-2xl mx-auto">
      {/* Sliders Container */}
      <div className="w-full grid grid-cols-2 gap-4 bg-black/40 p-4 rounded-2xl border border-white/10">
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

      {/* Visual Bar Splitter */}
      <div className="w-full bg-[#140b28] p-5 rounded-2xl border border-white/15 text-center flex flex-col items-center justify-center min-h-[140px] shadow-inner">
        <div className="text-xs font-black text-slate-300 mb-2">
          {dividend} Whole Bar Units Partitioned into {divisor} Equal Parts:
        </div>

        <div className="w-full max-w-lg grid grid-cols-4 gap-2 my-2">
          {Array.from({ length: divisor }).map((_, idx) => (
            <div
              key={idx}
              className="bg-amber-500/20 border-2 border-amber-400 rounded-xl p-2.5 flex flex-col items-center justify-center shadow-md"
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

      {/* Status Bar & Action Controls */}
      <div className="w-full bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#facc15]" />
          <span className="text-xs sm:text-sm font-black text-amber-200">
            {dividend} ÷ {divisor} = {res.numerator}/{res.denominator} ({res.whole} {res.remainderNumerator}/{res.remainderDenominator})
          </span>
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
