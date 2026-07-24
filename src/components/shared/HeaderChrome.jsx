import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import { Home, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { setMuteState, isMuted } from '../../utils/audio';

export default function HeaderChrome({ onOpenOnboarding }) {
  const { setCurrentPhase } = useJourney();
  const [muted, setMuted] = useState(isMuted());

  const handleToggleMute = () => {
    const nextMute = !muted;
    setMuted(nextMute);
    setMuteState(nextMute);
  };

  return (
    <div className="w-full flex items-center justify-between px-4 py-2 z-30 shrink-0">
      {/* Home / Onboarding Button */}
      <button
        onClick={onOpenOnboarding || (() => setCurrentPhase('wonder'))}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-bold transition-all shadow-md active:scale-95"
      >
        <Home className="w-4 h-4 text-[#f5a623]" />
        <span>Home</span>
      </button>

      {/* Curriculum Badge */}
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-extrabold shadow-sm">
        <Sparkles className="w-3.5 h-3.5 text-[#ffcf4d] animate-pulse" />
        <span>Singapore MOE Curriculum · Grade 5</span>
      </div>

      {/* Audio Mute Toggle */}
      <button
        onClick={handleToggleMute}
        className={`p-2 rounded-xl border transition-all active:scale-95 ${
          muted
            ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
            : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
        }`}
        title={muted ? "Unmute Narration" : "Mute Narration"}
      >
        {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>
    </div>
  );
}
