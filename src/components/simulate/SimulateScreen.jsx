import React, { useState, useEffect } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { simulateStations } from '../../data/simulateContent';
import FeedbackModal from '../shared/FeedbackModal';
import BarSplitterStation from './stations/BarSplitterStation';
import PizzaFairShareStation from './stations/PizzaFairShareStation';
import FractionSliderStation from './stations/FractionSliderStation';
import SpotTheSlipUpStation from './stations/SpotTheSlipUpStation';
import { speakText, stopAudio } from '../../utils/audio';

export default function SimulateScreen() {
  const { completePhase, markStationVisited, simulateStationsVisited } = useJourney();
  const [activeTab, setActiveTab] = useState('A');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const stationIds = ['A', 'B', 'C', 'D'];
  const activeStationIndex = stationIds.indexOf(activeTab);
  const currentStation = simulateStations.find(s => s.id === activeTab) || simulateStations[0];

  // Trigger narration for current station subtitle or question prompt
  useEffect(() => {
    stopAudio();
    if (currentStation) {
      const activeQ = currentStation.questions?.[questionIndex];
      const textToSpeak = activeQ?.questionText || activeQ?.label || currentStation.subtitle;
      speakText(textToSpeak);
    }
    return () => stopAudio();
  }, [activeTab, questionIndex]);

  const handleTabChange = (tabId) => {
    stopAudio();
    setActiveTab(tabId);
    setQuestionIndex(0);
    markStationVisited(tabId);
  };

  const handleAnswerSubmit = (feedbackData) => {
    stopAudio();
    setFeedback(feedbackData);
    markStationVisited(activeTab);
  };

  const handlePopupCloseAndAutoAdvance = () => {
    stopAudio();
    setFeedback(null);

    if (questionIndex < 2) {
      setQuestionIndex(prev => prev + 1);
    } else {
      if (activeStationIndex < stationIds.length - 1) {
        const nextStationId = stationIds[activeStationIndex + 1];
        setActiveTab(nextStationId);
        setQuestionIndex(0);
        markStationVisited(nextStationId);
      } else {
        completePhase('simulate');
      }
    }
  };

  const handleNextStation = () => {
    stopAudio();
    if (activeStationIndex < stationIds.length - 1) {
      handleTabChange(stationIds[activeStationIndex + 1]);
    } else {
      completePhase('simulate');
    }
  };

  const handlePrevStation = () => {
    stopAudio();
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
        <h2 className="text-2xl sm:text-3xl font-black text-[#facc15] flex items-center justify-center gap-2 drop-shadow-md">
          <span>🧪</span>
          <span>Simulate</span>
        </h2>
        <p className="text-xs sm:text-sm font-black text-white mt-0.5">
          Explore & Discover — Learn division as a fraction!
        </p>

        {/* 2. Top Station Sub-Nav Bar */}
        <div className="flex items-center justify-center gap-2 mt-2">
          {simulateStations.map((st) => {
            const isActive = activeTab === st.id;
            const isVisited = simulateStationsVisited[st.id];

            return (
              <button
                key={st.id}
                onClick={() => handleTabChange(st.id)}
                className={`px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 text-xs sm:text-sm font-black transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 border-amber-300 shadow-glow-gold scale-105'
                    : isVisited
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300'
                    : 'bg-white/15 hover:bg-white/25 border-white/20 text-white'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-black/40 text-white flex items-center justify-center text-xs font-black">
                  {st.id}
                </span>
                <span className="text-base">{st.icon}</span>
                <span className="hidden sm:inline">{st.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Central Simulation Card Box - Single Frame (No Scrolling) */}
      <div className="w-full flex-1 glass-panel bg-[#1c1238]/95 border-2 border-white/20 rounded-3xl p-4 sm:p-6 flex flex-col justify-between items-center text-center shadow-2xl relative my-1 overflow-hidden">
        <div className="w-full text-left mb-2 border-b-2 border-white/15 pb-2 flex items-center justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-[#facc15] flex items-center gap-2">
              <span>{currentStation.icon}</span>
              <span>{currentStation.name}</span>
            </h3>
            <p className="text-xs sm:text-sm font-extrabold text-white mt-0.5">
              {currentStation.subtitle}
            </p>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-amber-400/20 text-xs sm:text-sm font-black text-amber-300 border-2 border-amber-400/50 shrink-0">
            Question {questionIndex + 1} of 3
          </div>
        </div>

        <div className="w-full flex-1 flex flex-col items-center justify-center my-1 overflow-hidden">
          {renderStationContent()}
        </div>
      </div>

      {/* 4. Instant Single-Click Navigation Controls */}
      <div className="w-full flex items-center justify-between mt-2 px-1">
        <button
          onClick={handlePrevStation}
          disabled={activeStationIndex === 0}
          className={`px-5 py-2 rounded-xl font-extrabold text-sm transition-all border border-white/10 flex items-center gap-1.5 ${
            activeStationIndex === 0
              ? 'opacity-30 cursor-not-allowed bg-[#241846] text-white/40'
              : 'bg-[#241846] text-white/80 hover:text-white hover:bg-white/20 active:scale-95 cursor-pointer'
          }`}
        >
          <span>← Previous Station</span>
        </button>

        <button
          onClick={handleNextStation}
          className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 font-black text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span>Next Station →</span>
        </button>
      </div>

      {/* Feedback Popup Modal */}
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
