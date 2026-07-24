import React, { useState, useEffect } from 'react';
import FractionDisplay from '../../shared/FractionDisplay';
import { divideToFraction, randInt } from '../../../engine/fractionMath';
import { simulateStations } from '../../../data/simulateContent';
import { Sparkles, RefreshCw } from 'lucide-react';

export default function PizzaFairShareStation({ questionIndex = 0, onAnswerSubmit }) {
  const stationData = simulateStations[1];
  const qConfig = stationData.questions[questionIndex] || stationData.questions[0];

  const [dividend, setDividend] = useState(qConfig.dividend);
  const [divisor, setDivisor] = useState(qConfig.divisor);

  useEffect(() => {
    setDividend(qConfig.dividend);
    setDivisor(qConfig.divisor);
  }, [questionIndex]);

  const res = divideToFraction(dividend, divisor);

  const handleNewNumber = () => {
    setDividend(randInt(3, 8));
    setDivisor(randInt(2, 5));
  };

  const handleSubmit = () => {
    if (onAnswerSubmit) {
      onAnswerSubmit({
        isCorrect: true,
        title: "Correct! 🎉",
        explanationSteps: [
          `Sharing ${dividend} pizzas equally among ${divisor} friends:`,
          `Each friend gets 1 whole pizza + ${res.remainderNumerator}/${res.remainderDenominator} of another pizza!`
        ],
        correctAnswer: `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}`
      });
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-3 max-w-2xl mx-auto">
      {/* Question Label */}
      <div className="text-xs uppercase font-extrabold text-[#facc15] tracking-wider">
        {qConfig.label}
      </div>

      {/* Sliders Container */}
      <div className="w-full grid grid-cols-2 gap-4 bg-black/40 p-3.5 rounded-2xl border border-white/10">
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
      <div className="w-full bg-[#140b28] p-4 rounded-2xl border border-white/15 text-center flex flex-col items-center justify-center min-h-[140px] shadow-inner">
        <div className="flex flex-wrap items-center justify-center gap-3 my-2">
          {Array.from({ length: dividend }).map((_, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 border-2 border-white flex items-center justify-center text-lg shadow-md">
                🍕
              </div>
              <span className="text-[10px] text-slate-300 font-bold mt-1">Pizza {idx + 1}</span>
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

      {/* Bottom Status Chip & Controls matching Screenshot 3 */}
      <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-2.5 flex items-center justify-between">
        <div className="px-3 py-1 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-300 text-xs font-black flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
          <span>Fair Share: {res.whole} whole + {res.remainderNumerator}/{res.remainderDenominator} slice</span>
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
