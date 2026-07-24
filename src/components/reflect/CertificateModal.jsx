import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { Sparkles, Award, Printer, X, CheckCircle } from 'lucide-react';

export default function CertificateModal({ isOpen, onClose }) {
  const { studentName, setStudentName, xp, getTotalStars } = useGame();
  const [nameInput, setNameInput] = useState(studentName || "Alex");
  const [isEditing, setIsEditing] = useState(false);

  if (!isOpen) return null;

  const handleSaveName = () => {
    setStudentName(nameInput);
    setIsEditing(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const todayDate = new Date().toLocaleDateString('en-SG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
      <div className="max-w-3xl w-full rounded-3xl bg-gradient-to-b from-[#2b1a4a] to-[#1a1130] p-6 sm:p-8 border-4 border-[#f5a623] shadow-glow-gold relative flex flex-col items-center text-center">
        {/* Close X */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors print:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Outer Border Frame */}
        <div className="w-full border-2 border-amber-400/40 rounded-2xl p-6 sm:p-8 bg-black/30 relative overflow-hidden">
          {/* Top Seal / Badge */}
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f5a623] to-[#ffcf4d] flex items-center justify-center text-slate-950 shadow-glow-gold">
              <Award className="w-7 h-7 stroke-[2.5]" />
            </div>
          </div>

          <span className="text-xs uppercase tracking-widest font-black text-amber-300">
            Official Singapore MOE Mathematics Certificate
          </span>

          <h2 className="text-3xl sm:text-4xl font-black text-white my-2 tracking-wide">
            CERTIFICATE OF MASTERY
          </h2>

          <p className="text-sm font-semibold text-slate-300 italic">
            This certificate is proudly awarded to
          </p>

          {/* Student Name */}
          <div className="my-4">
            {isEditing ? (
              <div className="flex items-center justify-center gap-2 max-w-sm mx-auto print:hidden">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="px-4 py-2 rounded-xl bg-white text-slate-900 font-extrabold text-xl text-center border-2 border-amber-400 focus:outline-none"
                />
                <button
                  onClick={handleSaveName}
                  className="p-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black hover:bg-emerald-400"
                >
                  <CheckCircle className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] via-[#ffcf4d] to-amber-200 underline decoration-amber-500/50">
                  {studentName || "Alex"}
                </span>
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-xs text-amber-400 underline font-bold print:hidden ml-2"
                >
                  Edit Name
                </button>
              </div>
            )}
          </div>

          <p className="text-sm sm:text-base font-bold text-slate-200 max-w-xl mx-auto leading-relaxed">
            For successfully completing all 5 phases of the <span className="text-amber-300 font-extrabold">Primary 5 Fractions as Division</span> module (a ÷ b = a/b), demonstrating exceptional conceptual understanding and equal-sharing mastery.
          </p>

          {/* Achievements Summary */}
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto my-6 p-3 rounded-2xl bg-white/5 border border-white/10">
            <div>
              <div className="text-xs text-amber-300 uppercase font-black">Level</div>
              <div className="text-lg font-black text-white">Grade 5</div>
            </div>
            <div>
              <div className="text-xs text-amber-300 uppercase font-black">Total XP</div>
              <div className="text-lg font-black text-cyan-300">{xp} XP</div>
            </div>
            <div>
              <div className="text-xs text-amber-300 uppercase font-black">Stars</div>
              <div className="text-lg font-black text-amber-400">{getTotalStars()} ⭐</div>
            </div>
          </div>

          {/* Footer Signature Block */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10 text-left text-xs font-bold text-slate-400">
            <div>
              <div>Date Issued: <span className="text-white font-extrabold">{todayDate}</span></div>
              <div>Curriculum: <span className="text-amber-300 font-extrabold">Singapore MOE Primary 5</span></div>
            </div>
            <div className="text-right">
              <div className="text-amber-400 font-black text-sm">Intellia 360 Math</div>
              <div>Authorized Learning Engine</div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 mt-4 print:hidden">
          <button
            onClick={handlePrint}
            className="py-3 px-6 rounded-2xl bg-gradient-to-r from-[#f5a623] to-[#ffcf4d] text-slate-950 font-black text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Printer className="w-5 h-5" />
            <span>Print / Download Certificate</span>
          </button>
        </div>
      </div>
    </div>
  );
}
