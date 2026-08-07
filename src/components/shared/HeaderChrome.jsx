import React, { useState } from 'react';
import { useJourney } from '../../context/JourneyContext';
import PhaseTrackerBar from './PhaseTrackerBar';
import { Volume2, VolumeX } from 'lucide-react';
import { setMuteState, isMuted } from '../../utils/audio';

export default function HeaderChrome() {
  const { currentPhase, setCurrentPhase } = useJourney();
  const [muted, setMuted] = useState(isMuted());

  const handleToggleMute = () => {
    const nextMute = !muted;
    setMuted(nextMute);
    setMuteState(nextMute);
  };

  const isIntro = currentPhase === 'intro';

  return (
    <div className={`w-full flex items-center ${isIntro ? 'justify-center' : 'justify-between'} px-4 sm:px-6 py-3 z-40 shrink-0 select-none`}>
      {/* Top Left Controls: Home Button */}
      {!isIntro && (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPhase('intro')}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1f153d]/90 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-extrabold shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <span className="text-base">🏡</span>
            <span>Home</span>
          </button>
        </div>
      )}

      {/* Top Center: 5-Phase Navigation Bar with Mute Button right beside it */}
      <div className="flex items-center gap-2 sm:gap-3">
        {!isIntro && <PhaseTrackerBar />}

        <button
          onClick={handleToggleMute}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#180e33]/90 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-extrabold shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer shrink-0"
          title={muted ? "Unmute Narration" : "Mute Narration"}
        >
          {muted ? (
            <>
              <VolumeX className="w-4 h-4 text-rose-300" />
              <span className="text-xs text-rose-300 hidden sm:inline">Muted</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-emerald-300" />
              <span className="text-xs text-emerald-300 hidden sm:inline">Sound ON</span>
            </>
          )}
        </button>
      </div>

      {/* Top Right Spacer for symmetry */}
      {!isIntro && <div className="w-20 hidden sm:block" />}
    </div>
  );
}
