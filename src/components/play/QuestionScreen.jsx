import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { generateWorldQuestions } from '../../engine/questionGenerator';
import { worldsList } from '../../data/worlds';
import HUD from './HUD';
import AnswerTile from './AnswerTile';
import FeedbackModal from '../shared/FeedbackModal';
import MascotBubble from '../shared/MascotBubble';
import { speakText } from '../../utils/audio';

export default function QuestionScreen({ worldId, onBackToWorlds, onFinishPlay }) {
  const { hearts, recordAnswer, finishWorldAttempt, resetWorldState } = useGame();
  const world = worldsList.find(w => w.id === worldId) || worldsList[0];

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    resetWorldState();
    const generated = generateWorldQuestions(worldId, 10);
    setQuestions(generated);
    setCurrentIndex(0);
    setCorrectCount(0);
  }, [worldId]);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (hearts <= 0) {
      // Out of lives, record attempt
      finishWorldAttempt(worldId, correctCount, questions.length || 10);
      if (onBackToWorlds) onBackToWorlds();
    }
  }, [hearts]);

  if (!currentQuestion) return null;

  const handleTileClick = (option, idx) => {
    if (isAnswered) return;
    setSelectedOptionIndex(idx);
    setIsAnswered(true);

    const isCorrect = option.isCorrect;
    recordAnswer(isCorrect, worldId);

    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
      speakText("Awesome job! That's correct!");
      setTimeout(() => advanceToNext(), 1400);
    } else {
      speakText("Let's review why division gives us a fraction!");
      setFeedback({
        isCorrect: false,
        title: "Not quite!",
        explanationSteps: [
          `Question: ${currentQuestion.questionText}`,
          `Remember: a ÷ b is written directly as the fraction a/b.`
        ],
        correctAnswer: currentQuestion.correctAnswer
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
      // Completed all 10 questions of this world!
      finishWorldAttempt(worldId, correctCount + 1, questions.length);
      if (onBackToWorlds) onBackToWorlds();
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center w-full h-full overflow-hidden select-none z-10">
      {/* HUD Header */}
      <HUD
        questionIndex={currentIndex}
        totalQuestions={questions.length}
        worldName={`${world.icon} ${world.name}`}
      />

      {/* Mascot Bubble */}
      <MascotBubble text={world.description} />

      {/* Central Question & Answer Cards */}
      <div className="max-w-4xl mx-auto w-full flex-1 glass-panel rounded-3xl p-6 flex flex-col justify-between border-2 border-white/20 shadow-glow-purple my-2 relative">
        {/* Question Text */}
        <div className="bg-black/40 rounded-2xl p-5 border border-white/10 text-center my-2">
          <span className="text-xs font-black uppercase tracking-widest text-[#facc15]">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-relaxed mt-1">
            "{currentQuestion.questionText}"
          </h3>
        </div>

        {/* 2x2 Answer Tiles Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 my-3">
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

      {/* Feedback Popup for Incorrect Answers */}
      <FeedbackModal
        isOpen={!!feedback}
        isCorrect={false}
        title={feedback?.title}
        explanationSteps={feedback?.explanationSteps}
        correctAnswer={feedback?.correctAnswer}
        onClose={advanceToNext}
        autoCloseMs={3000}
      />
    </div>
  );
}
