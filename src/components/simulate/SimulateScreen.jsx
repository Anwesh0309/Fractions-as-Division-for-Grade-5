import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { simulateStations } from '../../data/simulateContent';
import FeedbackModal from '../shared/FeedbackModal';
import BarSplitterStation from './stations/BarSplitterStation';
import PizzaFairShareStation from './stations/PizzaFairShareStation';
import FractionSliderStation from './stations/FractionSliderStation';
import SpotTheSlipUpStation from './stations/SpotTheSlipUpStation';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export default function SimulateScreen() {
  const { setCurrentPhase, completePhase, markStationVisited, simulateStationsVisited } = useJourney();
  const [activeTab, setActiveTab] = useState('A');
  const [feedback, setFeedback] = useState(null);

  const stationIds = ['A', 'B', 'C', 'D'];
  const activeIndex = stationIds.indexOf(activeTab);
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
    if (activeIndex < stationIds.length - 1) {
      handleTabChange(stationIds[activeIndex + 1]);
    } else {
      completePhase('simulate');
      setCurrentPhase('play');
    }
  };

  const handlePrevStation = () => {
    if (activeIndex > 0) {
      handleTabChange(stationIds[activeIndex - 1]);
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
    <div className="flex-1 flex flex-col items-center justify-between px-4 py-2 max-w-4xl mx-auto w-full h-full overflow-hidden select-none z-10">
      {/* 1. Header Section */}
      <div className="text-center my-1">
        <h2 className="text-2xl sm:text-3xl font-black text-[#facc15] flex items-center justify-center gap-2">
          <span>🧪</span>
          <span>Simulate</span>
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-slate-300">
          Explore equal sharing — no wrong answers!
        </p>

        {/* 4 Station Sub-Navigation Dots & Icons */}
        <div className="flex items-center justify-center gap-4 mt-2">
          {simulateStations.map((st, idx) => {
            const isActive = activeTab === st.id;
            const isVisited = simulateStationsVisited[st.id];

            return (
              <button
                key={st.id}
                onClick={() => handleTabChange(st.id)}
                className="flex flex-col items-center gap-1 group transition-all"
                title={st.name}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-[#facc15] scale-125 shadow-glow-gold'
                      : isVisited
                      ? 'bg-emerald-400'
                      : 'bg-white/30 group-hover:bg-white/60'
                  }`}
                />
                <span className="text-base sm:text-lg transition-transform group-hover:scale-110">
                  {st.icon}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Central Simulation Main Card Box */}
      <div className="w-full flex-1 glass-panel bg-[#1c1238]/95 border border-white/15 rounded-3xl p-5 sm:p-7 flex flex-col justify-between items-center text-center shadow-2xl relative my-1 overflow-y-auto">
        {/* Station Title & Instruction */}
        <div className="mb-3">
          <h3 className="text-xl sm:text-2xl font-black text-[#facc15] flex items-center justify-center gap-2">
            <span>{currentStation.icon}</span>
            <span>{currentStation.name}</span>
          </h3>
          <p className="text-xs sm:text-sm font-bold text-slate-200 mt-1 max-w-lg mx-auto">
            {currentStation.subtitle}
          </p>
        </div>

        {/* Station Interactive Content Area */}
        <div className="w-full flex-1 flex flex-col items-center justify-center my-1">
          {renderStationContent()}
        </div>

        {/* Station Round Indicator Footer */}
        <div className="text-[11px] font-mono font-bold text-slate-400 mt-2">
          Station {activeIndex + 1} / {stationIds.length}
        </div>
      </div>

      {/* 3. Bottom Station Navigation Controls */}
      <div className="w-full flex items-center justify-between mt-2 px-1">
        <button
          onClick={handlePrevStation}
          disabled={activeIndex === 0}
          className={`px-5 py-2 rounded-full font-bold text-sm transition-all border border-white/10 flex items-center gap-1 ${
            activeIndex === 0
              ? 'opacity-30 cursor-not-allowed bg-[#241846] text-white/40'
              : 'bg-[#241846] text-white/80 hover:text-white hover:bg-white/20 active:scale-95'
          }`}
        >
          <span>‹</span>
          <span>Previous Station</span>
        </button>

        <button
          onClick={handleNextStation}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 font-black text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-1"
        >
          <span>{activeIndex === stationIds.length - 1 ? 'Go to Play 🎮' : 'Next Station'}</span>
          <span>›</span>
        </button>
      </div>

      {/* Correct / Wrong Feedback Popup Modal */}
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
