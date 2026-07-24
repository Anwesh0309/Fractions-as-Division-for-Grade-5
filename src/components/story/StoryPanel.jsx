import React from 'react';
import FractionDisplay from '../shared/FractionDisplay';

export default function StoryPanel({ panel }) {
  const renderVisual = () => {
    switch (panel.visualType) {
      case 'ribbon_measure':
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-4">
            <div className="text-sm font-bold text-amber-300 mb-2">7 Metres Ribbon Roll</div>
            <div className="w-full h-12 bg-gradient-to-r from-pink-500 via-[#f5a623] to-purple-500 rounded-2xl flex items-center justify-around border-2 border-white/20 shadow-lg">
              {[1, 2, 3, 4, 5, 6, 7].map((m) => (
                <div key={m} className="flex flex-col items-center">
                  <div className="w-0.5 h-6 bg-white/70" />
                  <span className="text-[10px] font-black text-white">{m}m</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              {[1, 2, 3, 4].map((b) => (
                <div key={b} className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-bold">
                  🎁 Box {b}
                </div>
              ))}
            </div>
          </div>
        );

      case 'bar_model_split':
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-4">
            <div className="text-sm font-bold text-amber-300 mb-3">4 Equal Bar Model Parts</div>
            <div className="w-full grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((part) => (
                <div key={part} className="bg-amber-500/20 border-2 border-amber-400 rounded-xl p-3 text-center flex flex-col items-center justify-center">
                  <span className="text-xs text-amber-200 font-bold mb-1">Part {part}</span>
                  <FractionDisplay numerator={7} denominator={4} size="md" colorClass="text-[#ffcf4d]" />
                </div>
              ))}
            </div>
          </div>
        );

      case 'mixed_number_group':
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-3">
            <div className="text-sm font-bold text-amber-300">Grouping 7/4 into Mixed Numbers</div>
            <div className="flex items-center gap-4">
              <div className="bg-emerald-500/20 border-2 border-emerald-400 rounded-2xl p-4 text-center">
                <div className="text-xs text-emerald-300 font-bold">1 Whole Metre</div>
                <div className="text-3xl font-black text-emerald-400">1</div>
              </div>
              <span className="text-2xl font-black text-white">+</span>
              <div className="bg-amber-500/20 border-2 border-amber-400 rounded-2xl p-4 text-center">
                <div className="text-xs text-amber-300 font-bold">Leftover Fraction</div>
                <FractionDisplay numerator={3} denominator={4} size="md" colorClass="text-[#ffcf4d]" />
              </div>
            </div>
            <div className="text-2xl font-black text-[#ffcf4d] mt-2">
              7/4 = 1 ¾ metres
            </div>
          </div>
        );

      case 'number_sentence_card':
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-4">
            <div className="bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] text-slate-950 rounded-3xl p-6 shadow-glow-gold text-center border-4 border-white/40">
              <div className="text-xs uppercase font-black tracking-widest text-slate-900 mb-1">Division Rule</div>
              <div className="text-3xl sm:text-4xl font-black my-2">
                7 ÷ 4 = <span className="underline decoration-wavy">7/4</span> = 1 ¾
              </div>
              <p className="text-xs font-extrabold text-slate-900 mt-2">
                "Division always creates a fraction!"
              </p>
            </div>
          </div>
        );

      case 'pie_counter':
      case 'pie_slice_grid':
      case 'packed_boxes':
      case 'formula_banner':
      default:
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
            <div className="text-6xl mb-3">🥧</div>
            <div className="text-xl font-black text-[#ffcf4d]">
              {panel.highlightChip}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
      {/* Left Visual Illustration Panel */}
      <div className="w-full h-48 md:h-64 bg-black/40 rounded-3xl border border-white/15 p-4 flex items-center justify-center relative overflow-hidden shadow-inner">
        {renderVisual()}
      </div>

      {/* Right Content Panel */}
      <div className="flex flex-col justify-between h-full space-y-3">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-amber-300 mb-2">
            {panel.title}
          </h3>
          <p className="text-sm sm:text-base font-bold text-slate-100 leading-relaxed">
            {panel.paragraph}
          </p>
        </div>

        {/* Highlight Chip */}
        <div className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-extrabold">
          {panel.highlightChip}
        </div>
      </div>
    </div>
  );
}
