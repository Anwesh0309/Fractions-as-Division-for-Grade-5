import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { generateWorldQuestions } from '../../engine/questionGenerator';
import { worldsList } from '../../data/worlds';
import HUD from './HUD';
import AnswerTile from './AnswerTile';
import FeedbackModal from '../shared/FeedbackModal';
import { speakText, stopAudio } from '../../utils/audio';

export default function QuestionScreen({ worldId, onBackToWorlds, onFinishPlay }) {
  const { hearts, recordAnswer, finishWorldAttempt, resetSingleWorld, resetWorldState, worldScores } = useGame();
  const world = worldsList.find(w => w.id === worldId) || worldsList[0];

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isOutOfHearts, setIsOutOfHearts] = useState(false);

  useEffect(() => {
    resetWorldState();
    const generated = generateWorldQuestions(worldId, 10);
    setQuestions(generated);
    setCurrentIndex(0);
    setCorrectCount(0);
    setIsOutOfHearts(false);
  }, [worldId]);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    stopAudio();
    if (currentQuestion) {
      speakText(currentQuestion.questionText);
    }
    return () => stopAudio();
  }, [currentIndex, worldId, questions]);

  useEffect(() => {
    if (hearts <= 0 && !isOutOfHearts) {
      setIsOutOfHearts(true);
      stopAudio();
      speakText("Out of hearts! Teleporting to world list.");
      setFeedback({
        isCorrect: false,
        title: "Out of Hearts! 💔",
        explanationSteps: [
          `You lost all 3 hearts in ${world.name}.`,
          `Teleporting back to World List in 3 seconds...`
        ]
      });
    }
  }, [hearts]);

  if (!currentQuestion) return null;

  const handleTileClick = (option, idx) => {
    if (isAnswered) return;
    stopAudio();
    setSelectedOptionIndex(idx);
    setIsAnswered(true);

    const isCorrect = option.isCorrect;
    recordAnswer(isCorrect, worldId);

    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
      setFeedback({
        isCorrect: true,
        title: "That's Right! Keep it up! 🎉",
        explanationSteps: [`The answer is: ${currentQuestion.correctAnswer}`]
      });
    } else {
      if (hearts > 1) {
        setFeedback({
          isCorrect: false,
          title: "Not Quite! Let's try again 🥺",
          explanationSteps: [`Correct answer is ${currentQuestion.correctAnswer}`]
        });
      }
    }
  };

  const advanceToNext = () => {
    stopAudio();
    setFeedback(null);

    if (isOutOfHearts) {
      resetSingleWorld(worldId);
      if (onBackToWorlds) onBackToWorlds();
      return;
    }

    setIsAnswered(false);
    setSelectedOptionIndex(null);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      const finalCorrect = correctCount + (questions[currentIndex]?.options[selectedOptionIndex]?.isCorrect ? 1 : 0);
      if (finalCorrect >= 4) {
        finishWorldAttempt(worldId, finalCorrect, questions.length);
      } else {
        resetSingleWorld(worldId);
      }
      if (onBackToWorlds) onBackToWorlds();
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center w-full h-full overflow-hidden select-none z-10 px-4 py-2">
      {/* HUD Header */}
      <HUD
        questionIndex={currentIndex}
        totalQuestions={questions.length}
        worldName={world.name}
        starsCount={worldScores[worldId]?.stars || 0}
        onBackToWorlds={() => {
          stopAudio();
          if (onBackToWorlds) onBackToWorlds();
        }}
      />

      {/* Main Question Card - Single Frame */}
      <div className="max-w-2xl mx-auto w-full flex-1 glass-panel bg-[#1c1238]/95 border-2 border-white/20 rounded-3xl p-5 sm:p-7 flex flex-col justify-between items-center text-center shadow-2xl my-1 relative overflow-hidden">
        {/* Question Text Centered */}
        <div className="my-auto">
          <h3 className="text-2xl sm:text-3xl font-black text-white leading-relaxed drop-shadow">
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

      {/* Feedback Popup Modal */}
      <FeedbackModal
        isOpen={!!feedback}
        isCorrect={feedback?.isCorrect}
        title={feedback?.title}
        explanationSteps={feedback?.explanationSteps}
        correctAnswer={feedback?.correctAnswer}
        onClose={advanceToNext}
        autoCloseMs={isOutOfHearts ? 3000 : 1000}
      />
    </div>
  );
}
