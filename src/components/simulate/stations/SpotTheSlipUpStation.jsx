import React, { useState } from 'react';
import { simulateStations } from '../../../data/simulateContent';
import { Sparkles, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

export default function SpotTheSlipUpStation({ onAnswerSubmit }) {
  const problems = simulateStations[3].problems;
  const [problemIndex, setProblemIndex] = useState(0);
  const currentProblem = problems[problemIndex];

  const handleNextProblem = () => {
    setProblemIndex((prev) => (prev + 1) % problems.length);
  };

  const handleStepClick = (step) => {
    if (onAnswerSubmit) {
      if (step.isError) {
        onAnswerSubmit({
          isCorrect: true,
          title: "🎉 You Spotted the Slip-Up!",
          explanationSteps: [
            "Great detective work!",
            `Correction: ${step.correction}`
          ],
          correctAnswer: step.correction
        });
      } else {
        onAnswerSubmit({
          isCorrect: false,
          title: "⚠️ Not Quite!",
          explanationSteps: [
            "That step is actually mathematically correct!",
            "Look closely at how the dividend and divisor were converted to fractions or mixed numbers."
          ]
        });
      }
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-3">
      {/* Question Header */}
      <div className="w-full bg-black/40 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
        <div>
          <span className="text-xs uppercase font-black text-amber-400">Problem {problemIndex + 1}/{problems.length}</span>
          <h4 className="text-base sm:text-lg font-black text-white">{currentProblem.questionText}</h4>
        </div>
        <button
          onClick={handleNextProblem}
          className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1 shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>New Problem</span>
        </button>
      </div>

      {/* Interactive Worked Steps */}
      <div className="w-full space-y-2.5 my-2">
        {currentProblem.steps.map((step, idx) => (
          <button
            key={idx}
            onClick={() => handleStepClick(step)}
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/15 hover:border-amber-400 hover:bg-white/10 transition-all text-left flex items-center justify-between group active:scale-[0.99]"
          >
            <span className="text-sm sm:text-base font-extrabold text-white group-hover:text-amber-300">
              {step.text}
            </span>
            <span className="text-xs font-black text-amber-400 uppercase tracking-wider bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30 group-hover:bg-amber-500/30">
              Tap to Spot Error
            </span>
          </button>
        ))}
      </div>

      {/* Station Subtitle Banner */}
      <div className="w-full bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3 text-center">
        <span className="text-xs sm:text-sm font-black text-amber-300">
          🔍 Tap the step containing the conceptual mistake to fix it!
        </span>
      </div>
    </div>
  );
}
