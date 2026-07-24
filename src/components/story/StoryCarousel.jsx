import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { storyArcs } from '../../data/storyContent';
import StoryPanel from './StoryPanel';
import MascotBubble from '../shared/MascotBubble';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export default function StoryCarousel() {
  const { setCurrentPhase, completePhase } = useJourney();
  const [arcIndex, setArcIndex] = useState(0);
  const [panelIndex, setPanelIndex] = useState(0);

  const currentArc = storyArcs[arcIndex] || storyArcs[0];
  const currentPanel = currentArc.panels[panelIndex];
  const totalPanels = currentArc.panels.length;

  const handleNext = () => {
    if (panelIndex < totalPanels - 1) {
      setPanelIndex(panelIndex + 1);
    } else {
      completePhase('story');
      setCurrentPhase('simulate');
    }
  };

  const handlePrev = () => {
    if (panelIndex > 0) {
      setPanelIndex(panelIndex - 1);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center px-4 py-2 max-w-5xl mx-auto w-full h-full overflow-hidden select-none">
      {/* Mascot Speech Bubble */}
      <MascotBubble text={currentPanel.mascotComment} />

      {/* Main Story Panel Container */}
      <div className="w-full flex-1 glass-panel rounded-3xl p-6 flex flex-col justify-between border-2 border-white/15 shadow-glow-purple my-2 relative">
        {/* Top Arc Header & Pagination Progress */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-2">
          <div>
            <span className="text-xs uppercase font-black tracking-wider text-amber-400">
              Story Arc {arcIndex + 1}/{storyArcs.length}
            </span>
            <h2 className="text-lg sm:text-xl font-black text-white">{currentArc.title}</h2>
          </div>

          <div className="flex items-center gap-2">
            {currentArc.panels.map((_, idx) => (
              <div
                key={idx}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === panelIndex
                    ? 'bg-[#f5a623] scale-125 shadow-glow-gold'
                    : idx < panelIndex
                    ? 'bg-emerald-400'
                    : 'bg-white/20'
                }`}
              />
            ))}
            <span className="text-xs font-bold text-slate-300 ml-2">
              {panelIndex + 1}/{totalPanels}
            </span>
          </div>
        </div>

        {/* Panel Component */}
        <StoryPanel panel={currentPanel} />

        {/* Bottom Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-3">
          <button
            onClick={handlePrev}
            disabled={panelIndex === 0}
            className={`px-5 py-2.5 rounded-xl font-extrabold flex items-center gap-2 text-sm transition-all ${
              panelIndex === 0
                ? 'opacity-40 cursor-not-allowed bg-white/5 text-white/40'
                : 'bg-white/10 hover:bg-white/20 text-white active:scale-95'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <span>{panelIndex === totalPanels - 1 ? 'Go to Simulate 🚀' : 'Next Panel'}</span>
            <ArrowRight className="w-5 h-5 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
}
