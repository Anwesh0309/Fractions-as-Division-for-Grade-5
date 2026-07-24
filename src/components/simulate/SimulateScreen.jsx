import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { simulateStations } from '../../data/simulateContent';
import MascotBubble from '../shared/MascotBubble';
import FeedbackModal from '../shared/FeedbackModal';
import BarSplitterStation from './stations/BarSplitterStation';
import PizzaFairShareStation from './stations/PizzaFairShareStation';
import FractionSliderStation from './stations/FractionSliderStation';
import SpotTheSlipUpStation from './stations/SpotTheSlipUpStation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SimulateScreen() {
  const { setCurrentPhase, completePhase, markStationVisited, simulateStationsVisited } = useJourney();
  const [activeTab, setActiveTab] = useState('A');
  const [feedback, setFeedback] = useState(null);

  const currentStation = simulateStations.find(s => s.id === activeTab) || simulateStations[0];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    markStationVisited(tabId);
  };

  const handleAnswerSubmit = (feedbackData) => {
    setFeedback(feedbackData);
    markStationVisited(activeTab);
  };

  const handleNextStation = () => {
    const ids = ['A', 'B', 'C', 'D'];
    const idx = ids.indexOf(activeTab);
    if (idx < ids.length - 1) {
      handleTabChange(ids[idx + 1]);
    } else {
      completePhase('simulate');
      setCurrentPhase('play');
    }
  };

  const handlePrevStation = () => {
    const ids = ['A', 'B', 'C', 'D'];
    const idx = ids.indexOf(activeTab);
    if (idx > 0) {
      handleTabChange(ids[idx - 1]);
    }
  };

  const renderStationContent = () => {
    switch (activeTab) {
      case 'A':
        return <BarSplitterStation onAnswerSubmit={handleAnswerSubmit} />;
      case 'B':
        return <PizzaFairShareStation onAnswerSubmit={handleAnswerSubmit} />;
      case 'C':
        return <FractionSliderStation onAnswerSubmit={handleAnswerSubmit} />;
      case 'D':
        return <SpotTheSlipUpStation onAnswerSubmit={handleAnswerSubmit} />;
      default:
        return <BarSplitterStation onAnswerSubmit={handleAnswerSubmit} />;
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-5xl mx-auto w-full h-full overflow-hidden select-none">
      {/* Mascot Bubble */}
      <MascotBubble text={currentStation.instruction} />

      {/* Main Simulate Container */}
      <div className="w-full flex-1 glass-panel rounded-3xl p-5 flex flex-col justify-between border-2 border-cyan-500/30 shadow-glow-purple my-2 relative">
        {/* Top 4 Station Navigation Tabs */}
        <div className="grid grid-cols-4 gap-2 pb-3 border-b border-white/10">
          {simulateStations.map((st) => {
            const isActive = activeTab === st.id;
            const isVisited = simulateStationsVisited[st.id];

            return (
              <button
                key={st.id}
                onClick={() => handleTabChange(st.id)}
                className={`py-2 px-3 rounded-2xl flex items-center justify-center gap-2 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-black shadow-lg scale-105'
                    : isVisited
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-extrabold'
                    : 'bg-white/5 text-white/70 border border-white/10 font-bold hover:bg-white/10'
                }`}
              >
                <span className="text-lg">{st.icon}</span>
                <span className="text-xs sm:text-sm font-extrabold truncate hidden xs:inline">{st.name}</span>
                {isVisited && !isActive && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Station Content */}
        <div className="my-3 flex-1 flex flex-col justify-center">
          {renderStationContent()}
        </div>

        {/* Bottom Station Navigation */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <button
            onClick={handlePrevStation}
            disabled={activeTab === 'A'}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-sm flex items-center gap-1.5 transition-all ${
              activeTab === 'A'
                ? 'opacity-40 cursor-not-allowed bg-white/5 text-white/40'
                : 'bg-white/10 hover:bg-white/20 text-white active:scale-95'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Station</span>
          </button>

          <button
            onClick={handleNextStation}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <span>{activeTab === 'D' ? 'Go to Play 🎮' : 'Next Station'}</span>
            <ArrowRight className="w-5 h-5 stroke-[3]" />
          </button>
        </div>
      </div>

      {/* Feedback Popup Modal */}
      <FeedbackModal
        isOpen={!!feedback}
        isCorrect={feedback?.isCorrect}
        title={feedback?.title}
        explanationSteps={feedback?.explanationSteps}
        correctAnswer={feedback?.correctAnswer}
        onClose={() => setFeedback(null)}
      />
    </div>
  );
}
