import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { generateWorldQuestions } from '../../engine/questionGenerator';
import { worldsList } from '../../data/worlds';
import HUD from './HUD';
import AnswerTile from './AnswerTile';
import FeedbackModal from '../shared/FeedbackModal';
import { speakText } from '../../utils/audio';

export default function QuestionScreen({ worldId, onBackToWorlds, onFinishPlay }) {
  const { hearts, recordAnswer, finishWorldAttempt, resetWorldState, worldScores } = useGame();
  const world = worldsList.find(w => w.id === worldId) || worldsList[0];

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isFailedRetry, setIsFailedRetry] = useState(false);

  useEffect(() => {
    resetWorldState();
    const generated = generateWorldQuestions(worldId, 10);
    setQuestions(generated);
    setCurrentIndex(0);
    setCorrectCount(0);
    setIsFailedRetry(false);
  }, [worldId]);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (hearts <= 0) {
      // 3 Hearts Lost! Check if student reached >= 4 correct answers
      if (correctCount >= 4) {
        finishWorldAttempt(worldId, correctCount, questions.length || 10);
        if (onBackToWorlds) onBackToWorlds();
      } else {
        // Failed attempt with < 4 correct answers -> Must retry world!
        setIsFailedRetry(true);
      }
    }
  }, [hearts]);

  if (isFailedRetry) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4 max-w-md mx-auto text-center z-10">
        <div className="glass-panel bg-[#2a1324]/95 border-2 border-rose-500 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
          <div className="text-5xl animate-bounce">💔</div>
          <h3 className="text-2xl font-black text-rose-300">3 Hearts Lost!</h3>
          <p className="text-sm font-bold text-slate-200">
            You earned <span className="text-amber-300 font-extrabold">{correctCount}</span> correct answers. You need at least <span className="text-emerald-400 font-extrabold">4 correct answers</span> to unlock the next world!
          </p>
          <button
            onClick={() => {
              resetWorldState();
              const generated = generateWorldQuestions(worldId, 10);
              setQuestions(generated);
              setCurrentIndex(0);
              setCorrectCount(0);
              setIsFailedRetry(false);
            }}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-black text-base shadow-glow-rose hover:scale-105 transition-all"
          >
            🔄 Retry World {worldId}
          </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const handleTileClick = (option, idx) => {
    if (isAnswered) return;
    setSelectedOptionIndex(idx);
    setIsAnswered(true);

    const isCorrect = option.isCorrect;
    recordAnswer(isCorrect, worldId);

    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
      speakText("Correct!");
      setFeedback({
        isCorrect: true,
        title: "Correct! 🎉",
        explanationSteps: [`The sequence is: ${currentQuestion.correctAnswer}`]
      });
    } else {
      speakText("Not quite!");
      setFeedback({
        isCorrect: false,
        title: "Not quite!",
        explanationSteps: [`Correct answer is ${currentQuestion.correctAnswer}`]
      });
    }
  };

  const advanceToNext = () => {
    setFeedback(null);
    setIsAnswered(false);
    setSelectedOptionIndex(null);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Completed all 10 questions!
      const finalCorrect = correctCount + (questions[currentIndex]?.options[selectedOptionIndex]?.isCorrect ? 1 : 0);
      if (finalCorrect >= 4) {
        finishWorldAttempt(worldId, finalCorrect, questions.length);
        if (onBackToWorlds) onBackToWorlds();
      } else {
        setIsFailedRetry(true);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center w-full h-full overflow-hidden select-none z-10 px-4 py-2">
      {/* HUD Header matching Screenshot */}
      <HUD
        questionIndex={currentIndex}
        totalQuestions={questions.length}
        worldName={world.name}
        starsCount={worldScores[worldId]?.stars || 0}
      />

      {/* Main Question Card matching Screenshot */}
      <div className="max-w-2xl mx-auto w-full flex-1 glass-panel bg-[#1c1238]/95 border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center text-center shadow-2xl my-2 relative min-h-[380px]">
        {/* Question Text Centered */}
        <div className="my-auto">
          <h3 className="text-2xl sm:text-3xl font-black text-white leading-relaxed">
            "{currentQuestion.questionText}"
          </h3>
        </div>

        {/* 2x2 Answer Tiles Grid */}
        <div className="w-full grid grid-cols-2 gap-3 sm:gap-4 my-auto">
          {currentQuestion.options.map((option, idx) => (
            <AnswerTile
              key={idx}
              option={option}
              isSelected={selectedOptionIndex === idx}
              isAnswered={isAnswered}
              onClick={() => handleTileClick(option, idx)}
            />
          ))}
        </div>
      </div>

      {/* Feedback Popup Modal with 1-Second Auto-Switching */}
      <FeedbackModal
        isOpen={!!feedback}
        isCorrect={feedback?.isCorrect}
        title={feedback?.title}
        explanationSteps={feedback?.explanationSteps}
        correctAnswer={feedback?.correctAnswer}
        onClose={advanceToNext}
        autoCloseMs={1000}
      />
    </div>
  );
}
