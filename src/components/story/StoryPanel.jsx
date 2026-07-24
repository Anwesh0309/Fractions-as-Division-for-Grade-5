import React from 'react';

export default function StoryPanel({ panel }) {
  return (
    <div className="w-full flex-1 flex flex-col md:flex-row items-stretch overflow-hidden">
      {/* Left Column: Generated HD Illustration Image */}
      <div className="w-full md:w-1/2 h-64 md:h-full relative overflow-hidden bg-black/40">
        <img
          src={panel.imageUrl}
          alt={panel.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* Subtle Inner Glow Border */}
        <div className="absolute inset-0 border-r border-white/10 pointer-events-none" />
      </div>

      {/* Right Column: Title, Paragraph, Highlight Chip, Mascot */}
      <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-4 text-left">
        <div>
          {/* Title */}
          <h3 className="text-2xl sm:text-3xl font-black text-[#facc15] mb-3 tracking-wide">
            {panel.title}
          </h3>

          {/* Paragraph Text */}
          <p className="text-sm sm:text-base font-bold text-slate-100 leading-relaxed">
            {panel.paragraph}
          </p>
        </div>

        {/* Highlight Chip */}
        <div className="bg-white/10 border border-amber-400/40 px-4 py-3 rounded-2xl text-[#facc15] font-extrabold text-xs sm:text-sm text-center shadow-md">
          {panel.highlightChip}
        </div>

        {/* Mascot Avatar & Speech Bubble at Bottom */}
        <div className="flex items-center gap-3 pt-2">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] p-0.5 shadow-glow-gold shrink-0">
            <div className="w-full h-full rounded-full bg-[#2b1a4a] flex items-center justify-center text-xl border border-white/20">
              🦁
            </div>
          </div>
          <div className="bg-white text-slate-900 px-4 py-2 rounded-2xl rounded-tl-none font-bold text-xs sm:text-sm shadow-lg border-2 border-amber-400">
            {panel.mascotComment}
          </div>
        </div>
      </div>
    </div>
  );
}
