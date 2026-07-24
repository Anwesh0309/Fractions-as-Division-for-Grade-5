import React from 'react';
import { simulateStations } from '../../../data/simulateContent';
import { RefreshCw } from 'lucide-react';

export default function SpotTheSlipUpStation({ questionIndex = 0, onAnswerSubmit }) {
  const stationData = simulateStations[3];
  const qConfig = stationData.questions[questionIndex] || stationData.questions[0];

  const handleStepClick = (step) => {
    if (onAnswerSubmit) {
      if (step.isError) {
        onAnswerSubmit({
          isCorrect: true,
          title: "Correct! 🎉",
          explanationSteps: [
            "Great detective work!",
            `Correction: ${step.correction}`
          ],
          correctAnswer: step.correction
        });
      } else {
        onAnswerSubmit({
          isCorrect: false,
          title: "Not quite!",
          explanationSteps: [
            "That step is mathematically correct!",
            "Look closely at the fraction conversion step."
          ]
        });
      }
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between items-center space-y-3 max-w-2xl mx-auto">
      {/* Question Header */}
      <div className="w-full bg-black/40 p-3.5 rounded-2xl border border-white/10 flex items-center justify-between">
        <div>
          <span className="text-xs uppercase font-extrabold text-[#facc15]">{qConfig.label}</span>
          <h4 className="text-sm sm:text-base font-black text-white">{qConfig.questionText}</h4>
        </div>
      </div>

      {/* Interactive Worked Steps */}
      <div className="w-full space-y-2.5 my-2">
        {qConfig.steps.map((step, idx) => (
          <button
            key={idx}
            onClick={() => handleStepClick(step)}
            className="w-full p-3.5 rounded-2xl bg-white/5 border border-white/15 hover:border-amber-400 hover:bg-white/10 transition-all text-left flex items-center justify-between group active:scale-[0.99]"
          >
            <span className="text-xs sm:text-sm font-extrabold text-white group-hover:text-amber-300">
              {step.text}
            </span>
            <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30 group-hover:bg-amber-500/30 shrink-0 ml-2">
              Tap to Spot Error
            </span>
          </button>
        ))}
      </div>

      {/* Subtitle Status Banner matching Screenshot 3 */}
      <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-2.5 flex items-center justify-center">
        <span className="text-xs font-black text-amber-300">
          🔍 Tap the step containing the conceptual mistake!
        </span>
      </div>
    </div>
  );
}
