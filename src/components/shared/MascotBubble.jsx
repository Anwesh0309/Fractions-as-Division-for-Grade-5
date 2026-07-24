import React, { useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { speakText } from '../../utils/audio';

export default function MascotBubble({ text, mood = "happy", onReplay }) {
  useEffect(() => {
    if (text) {
      speakText(text);
    }
  }, [text]);

  const handleReplay = () => {
    if (text) speakText(text);
    if (onReplay) onReplay();
  };

  return (
    <div className="flex items-start gap-3 max-w-2xl mx-auto w-full my-2 px-2 z-20 shrink-0">
      {/* Mascot Avatar Frame */}
      <div 
        onClick={handleReplay}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] p-0.5 shadow-glow-gold cursor-pointer shrink-0 hover:scale-105 transition-transform"
        title="Tap to listen to mascot"
      >
        <div className="w-full h-full rounded-full bg-[#2b1a4a] flex items-center justify-center text-2xl sm:text-3xl border border-white/20">
          🐻
        </div>
      </div>

      {/* Speech Bubble */}
      <div 
        onClick={handleReplay}
        className="flex-1 bg-white text-slate-900 rounded-2xl rounded-tl-none px-4 py-2.5 shadow-xl border-2 border-[#f5a623] relative cursor-pointer hover:bg-amber-50 transition-colors"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm sm:text-base font-extrabold leading-snug tracking-wide">
            {text}
          </p>
          <Volume2 className="w-4 h-4 text-amber-600 shrink-0 opacity-70" />
        </div>
      </div>
    </div>
  );
}
