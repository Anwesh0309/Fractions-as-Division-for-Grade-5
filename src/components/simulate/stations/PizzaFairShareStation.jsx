import React, { useState, useEffect } from 'react';
import FractionDisplay from '../../shared/FractionDisplay';
import { divideToFraction, randInt } from '../../../engine/fractionMath';
import { simulateStations } from '../../../data/simulateContent';
import { RefreshCw } from 'lucide-react';

export default function PizzaFairShareStation({ questionIndex = 0, onAnswerSubmit }) {
  const stationData = simulateStations[1];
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
    setDividend(randInt(2, 8));
    setDivisor(randInt(2, 5));
  };

  const handleSubmit = () => {
    const isCorrect = dividend === qConfig.targetDividend && divisor === qConfig.targetDivisor;
    if (onAnswerSubmit) {
      if (isCorrect) {
        onAnswerSubmit({
          isCorrect: true,
          title: "Correct! 🎉",
          explanationSteps: [
            `Sharing ${qConfig.targetDividend} pizzas among ${qConfig.targetDivisor} friends:`,
            `Each friend gets ${targetRes.whole} whole + ${targetRes.remainderNumerator}/${targetRes.remainderDenominator} slice!`
          ],
          correctAnswer: `${targetRes.whole} ${targetRes.remainderNumerator}/${targetRes.remainderDenominator}`
        });
      } else {
        onAnswerSubmit({
          isCorrect: false,
          title: "Not quite!",
          explanationSteps: [
            `Target: ${qConfig.targetDividend} pizzas ÷ ${qConfig.targetDivisor} friends`,
            `Adjust the sliders to match ${qConfig.targetDividend} pizzas and ${qConfig.targetDivisor} friends!`
          ]
        });
      }
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-2 max-w-2xl mx-auto overflow-hidden">
      {/* Question Label */}
      <div className="text-xs sm:text-sm uppercase font-black text-[#facc15] tracking-wider drop-shadow">
        🍕 {qConfig.label}
      </div>

      {/* Sliders Container */}
      <div className="w-full grid grid-cols-2 gap-4 bg-black/50 p-3 rounded-2xl border-2 border-white/15">
        <div>
          <label className="text-xs sm:text-sm uppercase font-black text-amber-300">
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
          <label className="text-xs sm:text-sm uppercase font-black text-pink-300">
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
      <div className="w-full bg-[#140b28] p-3 sm:p-4 rounded-2xl border-2 border-white/20 text-center flex flex-col items-center justify-center shadow-inner">
        <div className="flex flex-wrap items-center justify-center gap-3 my-1">
          {Array.from({ length: dividend }).map((_, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 border-2 border-white flex items-center justify-center text-xl shadow-md">
                🍕
              </div>
              <span className="text-[11px] text-white font-black mt-1">Pizza {idx + 1}</span>
            </div>
          ))}
        </div>

        <div className="mt-2 text-xl sm:text-3xl font-black text-white flex items-center gap-3">
          <span>{dividend} ÷ {divisor} =</span>
          <FractionDisplay numerator={dividend} denominator={divisor} size="lg" colorClass="text-[#facc15]" />
          <span>=</span>
          <FractionDisplay whole={res.whole} numerator={res.remainderNumerator} denominator={res.remainderDenominator} size="lg" colorClass="text-emerald-400" />
        </div>
      </div>

      {/* Bottom Status Chip & Controls */}
      <div className="w-full bg-black/50 border-2 border-white/15 rounded-2xl p-2.5 flex items-center justify-between">
        <div className="px-3 py-1.5 rounded-full bg-pink-500/20 border-2 border-pink-500 text-pink-300 text-xs sm:text-sm font-black flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-pink-400 animate-pulse" />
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
