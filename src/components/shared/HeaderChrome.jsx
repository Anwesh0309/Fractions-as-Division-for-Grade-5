import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import PhaseTrackerBar from './PhaseTrackerBar';
import { Volume2, VolumeX } from 'lucide-react';
import { setMuteState, isMuted } from '../../utils/audio';

export default function HeaderChrome() {
  const { setCurrentPhase } = useJourney();
  const [muted, setMuted] = useState(isMuted());

  const handleToggleMute = () => {
    const nextMute = !muted;
    setMuted(nextMute);
    setMuteState(nextMute);
  };

  return (
    <div className="w-full flex items-center justify-between px-4 sm:px-6 py-3 z-40 shrink-0 select-none">
      {/* Top Left: Home Button */}
      <button
        onClick={() => setCurrentPhase('intro')}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1f153d]/90 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-extrabold shadow-lg transition-all active:scale-95"
      >
        <span className="text-base">🏡</span>
        <span>Home</span>
      </button>

      {/* Top Center: 5-Phase Navigation Bar */}
      <PhaseTrackerBar />

      {/* Top Right: Audio Mute Button */}
      <button
        onClick={handleToggleMute}
        className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all shadow-md active:scale-95"
        title={muted ? "Unmute Narration" : "Mute Narration"}
      >
        {muted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-emerald-300" />}
      </button>
    </div>
  );
}
