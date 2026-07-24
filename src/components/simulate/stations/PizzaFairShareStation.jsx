import React, { useState } from 'react';
import FractionDisplay from '../../shared/FractionDisplay';
import { divideToFraction, randInt } from '../../../engine/fractionMath';
import { Sparkles, RefreshCw } from 'lucide-react';

export default function PizzaFairShareStation({ onAnswerSubmit }) {
  const [dividend, setDividend] = useState(5);
  const [divisor, setDivisor] = useState(3);

  const res = divideToFraction(dividend, divisor);

  const handleNewNumber = () => {
    setDividend(randInt(3, 8));
    setDivisor(randInt(2, 5));
  };

  const handleSubmit = () => {
    if (onAnswerSubmit) {
      onAnswerSubmit({
        isCorrect: true,
        title: "Pizza Fair-Share Verified!",
        explanationSteps: [
          `Total Pizzas: ${dividend}`,
          `Friends Sharing: ${divisor}`,
          `Each friend gets 1 whole pizza + ${res.remainderNumerator}/${res.remainderDenominator} of another pizza!`
        ],
        correctAnswer: `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}`
      });
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-3">
      {/* Controls */}
      <div className="w-full grid grid-cols-2 gap-4 bg-black/40 p-4 rounded-2xl border border-white/10">
        <div>
          <label className="text-xs uppercase font-extrabold text-amber-300">
            Pizzas: {dividend} 🍕
          </label>
          <input
            type="range"
            min="2"
            max="10"
            value={dividend}
            onChange={(e) => setDividend(parseInt(e.target.value))}
            className="w-full accent-[#f5a623] cursor-pointer mt-1"
          />
        </div>
        <div>
          <label className="text-xs uppercase font-extrabold text-pink-300">
            Friends: {divisor} 👥
          </label>
          <input
            type="range"
            min="2"
            max="5"
            value={divisor}
            onChange={(e) => setDivisor(parseInt(e.target.value))}
            className="w-full accent-pink-400 cursor-pointer mt-1"
          />
        </div>
      </div>

      {/* Visual Pizzas Grid */}
      <div className="w-full bg-[#150b28] p-4 rounded-2xl border border-white/15 text-center flex flex-col items-center justify-center min-h-[140px]">
        <div className="flex flex-wrap items-center justify-center gap-3 my-2">
          {Array.from({ length: dividend }).map((_, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 border-2 border-white flex items-center justify-center text-xl shadow-md">
                🍕
              </div>
              <span className="text-[10px] text-slate-300 font-bold mt-1">Pizza {idx + 1}</span>
            </div>
          ))}
        </div>

        <div className="mt-2 text-xl font-black text-white flex items-center gap-3">
          <span>{dividend} ÷ {divisor} =</span>
          <FractionDisplay numerator={dividend} denominator={divisor} size="md" colorClass="text-[#ffcf4d]" />
          <span>=</span>
          <FractionDisplay whole={res.whole} numerator={res.remainderNumerator} denominator={res.remainderDenominator} size="md" colorClass="text-emerald-400" />
        </div>
      </div>

      {/* Explanation Box */}
      <div className="w-full bg-pink-500/10 border border-pink-500/30 rounded-2xl p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-pink-400" />
          <span className="text-sm font-black text-pink-200">
            Fair Share: Each friend gets {res.whole} whole + {res.remainderNumerator}/{res.remainderDenominator} slice!
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleNewNumber}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>New Number</span>
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-xs font-black hover:brightness-110 shadow-sm"
          >
            Check Answer
          </button>
        </div>
      </div>
    </div>
  );
}
