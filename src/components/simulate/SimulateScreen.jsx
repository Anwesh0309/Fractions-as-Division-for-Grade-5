import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { simulateStations } from '../../data/simulateContent';
import FeedbackModal from '../shared/FeedbackModal';
import BarSplitterStation from './stations/BarSplitterStation';
import PizzaFairShareStation from './stations/PizzaFairShareStation';
import FractionSliderStation from './stations/FractionSliderStation';
import SpotTheSlipUpStation from './stations/SpotTheSlipUpStation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SimulateScreen() {
  const { setCurrentPhase, completePhase, markStationVisited, simulateStationsVisited } = useJourney();
  const [activeTab, setActiveTab] = useState('A');
  const [questionIndex, setQuestionIndex] = useState(0); // 0, 1, 2 for 3 questions per section
  const [feedback, setFeedback] = useState(null);

  const stationIds = ['A', 'B', 'C', 'D'];
  const activeStationIndex = stationIds.indexOf(activeTab);
  const currentStation = simulateStations.find(s => s.id === activeTab) || simulateStations[0];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setQuestionIndex(0);
    markStationVisited(tabId);
  };

  const handleAnswerSubmit = (feedbackData) => {
    setFeedback(feedbackData);
    markStationVisited(activeTab);
  };

  const handlePopupCloseAndAutoAdvance = () => {
    setFeedback(null);

    // If there are more questions in this station (0 -> 1 -> 2)
    if (questionIndex < 2) {
      setQuestionIndex(prev => prev + 1);
    } else {
      // Completed Q3 of current station -> Auto advance to next station!
      if (activeStationIndex < stationIds.length - 1) {
        const nextStationId = stationIds[activeStationIndex + 1];
        setActiveTab(nextStationId);
        setQuestionIndex(0);
        markStationVisited(nextStationId);
      } else {
        // Last station Q3 completed -> Advance to Play Phase!
        completePhase('simulate');
        setCurrentPhase('play');
      }
    }
  };

  const handleNextStation = () => {
    if (activeStationIndex < stationIds.length - 1) {
      handleTabChange(stationIds[activeStationIndex + 1]);
    } else {
      completePhase('simulate');
      setCurrentPhase('play');
    }
  };

  const handlePrevStation = () => {
    if (activeStationIndex > 0) {
      handleTabChange(stationIds[activeStationIndex - 1]);
    }
  };

  const renderStationContent = () => {
    switch (activeTab) {
      case 'A':
        return <BarSplitterStation questionIndex={questionIndex} onAnswerSubmit={handleAnswerSubmit} />;
      case 'B':
        return <PizzaFairShareStation questionIndex={questionIndex} onAnswerSubmit={handleAnswerSubmit} />;
      case 'C':
        return <FractionSliderStation questionIndex={questionIndex} onAnswerSubmit={handleAnswerSubmit} />;
      case 'D':
        return <SpotTheSlipUpStation questionIndex={questionIndex} onAnswerSubmit={handleAnswerSubmit} />;
      default:
        return <BarSplitterStation questionIndex={questionIndex} onAnswerSubmit={handleAnswerSubmit} />;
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
          Explore and discover — no wrong answers!
        </p>

        {/* 2. Top Station Sub-Nav Bar matching Screenshot 3 */}
        <div className="flex items-center justify-center gap-2 mt-2">
          {simulateStations.map((st) => {
            const isActive = activeTab === st.id;
            const isVisited = simulateStationsVisited[st.id];

            return (
              <button
                key={st.id}
                onClick={() => handleTabChange(st.id)}
                className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs font-black transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 shadow-glow-gold scale-105'
                    : isVisited
                    ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                    : 'bg-white/10 hover:bg-white/20 border border-white/10 text-white/80'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-black/40 text-white flex items-center justify-center text-[10px] font-black">
                  {st.id}
                </span>
                <span>{st.icon}</span>
                <span className="hidden sm:inline">{st.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Central Simulation Card Box matching Screenshot 3 */}
      <div className="w-full flex-1 glass-panel bg-[#1c1238]/95 border border-white/15 rounded-3xl p-5 sm:p-6 flex flex-col justify-between items-center text-center shadow-2xl relative my-1 overflow-y-auto min-h-[360px]">
        {/* Station Title & Subtitle */}
        <div className="w-full text-left mb-2 border-b border-white/10 pb-2 flex items-center justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-[#facc15] flex items-center gap-2">
              <span>{currentStation.icon}</span>
              <span>{currentStation.name}</span>
            </h3>
            <p className="text-xs font-semibold text-slate-300 mt-0.5">
              {currentStation.subtitle}
            </p>
          </div>
          <div className="px-3 py-1 rounded-full bg-white/10 text-xs font-black text-amber-300 border border-white/10">
            Question {questionIndex + 1} of 3
          </div>
        </div>

        {/* Station Interactive Content Area */}
        <div className="w-full flex-1 flex flex-col items-center justify-center my-1">
          {renderStationContent()}
        </div>
      </div>

      {/* 4. Bottom Station Navigation Controls matching Screenshot 3 */}
      <div className="w-full flex items-center justify-between mt-2 px-1">
        <button
          onClick={handlePrevStation}
          disabled={activeStationIndex === 0}
          className={`px-5 py-2 rounded-xl font-extrabold text-sm transition-all border border-white/10 flex items-center gap-1.5 ${
            activeStationIndex === 0
              ? 'opacity-30 cursor-not-allowed bg-[#241846] text-white/40'
              : 'bg-[#241846] text-white/80 hover:text-white hover:bg-white/20 active:scale-95'
          }`}
        >
          <span>← Previous Station</span>
        </button>

        <button
          onClick={handleNextStation}
          className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 font-black text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
        >
          <span>Next Station →</span>
        </button>
      </div>

      {/* Correct / Wrong Feedback Popup Modal (Matches screenshots 1 & 2 with 3s auto-switch) */}
      <FeedbackModal
        isOpen={!!feedback}
        isCorrect={feedback?.isCorrect}
        title={feedback?.title}
        explanationSteps={feedback?.explanationSteps}
        correctAnswer={feedback?.correctAnswer}
        onClose={handlePopupCloseAndAutoAdvance}
        autoCloseMs={3000}
      />
    </div>
  );
}
