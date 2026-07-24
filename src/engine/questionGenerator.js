import { fixed100Questions } from '../data/fixed100Questions';

export function generateWorldQuestions(worldId, count = 10) {
  const worldQuestions = fixed100Questions[worldId] || fixed100Questions[1];
  return worldQuestions.slice(0, count).map((q, idx) => ({
    id: q.id,
    questionNumber: idx + 1,
    questionText: q.questionText,
    correctAnswer: q.correctAnswer,
    options: q.options
  }));
}
