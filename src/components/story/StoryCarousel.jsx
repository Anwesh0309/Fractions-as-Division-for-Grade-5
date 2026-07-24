import React, { useState, useEffect } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { storyArcs } from '../../data/storyContent';
import StoryPanel from './StoryPanel';
import { speakText, stopAudio } from '../../utils/audio';

export default function StoryCarousel() {
  const { completePhase } = useJourney();
  const [arcIndex, setArcIndex] = useState(0);
  const [panelIndex, setPanelIndex] = useState(0);

  const currentArc = storyArcs[arcIndex] || storyArcs[0];
  const currentPanel = currentArc.panels[panelIndex];
  const totalPanels = currentArc.panels.length;

  useEffect(() => {
    if (currentPanel) {
      speakText(currentPanel.paragraph);
    }
    return () => {
      stopAudio(); // Stop audio when slide or screen changes
    };
  }, [panelIndex]);

  const handleNext = () => {
    stopAudio();
    if (panelIndex < totalPanels - 1) {
      setPanelIndex(panelIndex + 1);
    } else {
      completePhase('story');
    }
  };

  const handlePrev = () => {
    stopAudio();
    if (panelIndex > 0) {
      setPanelIndex(panelIndex - 1);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-4xl mx-auto w-full h-full overflow-hidden select-none z-10">
      {/* 1. Top Story Progress Line & Slide Counter (1 / 4) */}
      <div className="w-full flex items-center justify-between gap-4 mb-2 px-1">
        <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-purple-400 via-[#f5a623] to-[#facc15] transition-all duration-300"
            style={{ width: `${((panelIndex + 1) / totalPanels) * 100}%` }}
          />
        </div>
        <span className="text-xs font-mono font-bold text-slate-300 shrink-0">
          {panelIndex + 1} / {totalPanels}
        </span>
      </div>

      {/* 2. Main Story Card */}
      <div className="w-full flex-1 glass-panel bg-[#1c1238]/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col justify-between my-1">
        <StoryPanel panel={currentPanel} />
      </div>

      {/* 3. Bottom Navigation Controls (Back, Dots, Next) */}
      <div className="w-full flex items-center justify-between mt-3 px-1">
        <button
          onClick={handlePrev}
          disabled={panelIndex === 0}
          className={`px-5 py-2 rounded-full font-bold text-sm transition-all border border-white/10 flex items-center gap-1 ${
            panelIndex === 0
              ? 'opacity-30 cursor-not-allowed bg-[#241846] text-white/40'
              : 'bg-[#241846] text-white/80 hover:text-white hover:bg-white/20 active:scale-95 cursor-pointer'
          }`}
        >
          <span>‹</span>
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          {currentArc.panels.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                stopAudio();
                setPanelIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === panelIndex
                  ? 'bg-[#facc15] scale-125 shadow-glow-gold'
                  : 'bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 font-black text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
        >
          <span>{panelIndex === totalPanels - 1 ? 'Go to Simulate 🚀' : 'Next'}</span>
          <span>›</span>
        </button>
      </div>
    </div>
  );
}
