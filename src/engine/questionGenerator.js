import { questionTemplates } from '../data/questionTemplates';
import { shuffleArray, randInt, simplifyFraction, toMixedNumber } from './fractionMath';

/**
 * Distractor Generator Rules (PRD §4.2)
 * 1. Un-simplified fraction (e.g. 6/4 instead of 3/2 or 1 1/2)
 * 2. Inverted fraction (divisor / dividend swapped)
 * 3. Whole-number-only answer (ignoring remainder)
 * 4. Off-by-one numerator / denominator arithmetic slip
 */
export function generateDistractors(correctAnswer, meta = {}) {
  const distractors = new Set();
  const { dividend = 7, divisor = 4, numerator = 7, denominator = 4, whole = 1, type = "fraction" } = meta;

  if (type === "fraction" || type === "simplify") {
    // Distractor 1: Inverted
    distractors.add(`${denominator}/${numerator}`);
    // Distractor 2: Unsimplified or off-by-one
    distractors.add(`${numerator + 1}/${denominator}`);
    distractors.add(`${numerator}/${denominator + 1}`);
    // Distractor 3: Whole number only
    distractors.add(`${Math.floor(dividend / divisor)}`);
  } else if (type === "mixed") {
    // Distractor 1: Off by one numerator
    if (numerator > 0) distractors.add(`${whole} ${numerator + 1}/${denominator}`);
    // Distractor 2: Off by one whole
    distractors.add(`${whole + 1} ${numerator}/${denominator}`);
    // Distractor 3: Inverted remainder
    distractors.add(`${whole} ${denominator}/${numerator + 1 || 1}`);
    // Distractor 4: Whole number only
    distractors.add(`${whole}`);
  } else if (type === "fraction_div") {
    distractors.add(`1/${denominator * 2}`);
    distractors.add(`${denominator}/1`);
    distractors.add(`2/${denominator}`);
  } else if (type === "notation") {
    distractors.add(`${divisor} ÷ ${dividend}`);
    distractors.add(`${dividend} × ${divisor}`);
    distractors.add(`${dividend} + ${divisor}`);
  } else if (type === "sentence") {
    distractors.add("5 × 2 = 10");
    distractors.add("2 ÷ 5 = 2/5");
    distractors.add("5 + 2 = 7");
  } else if (type === "remainder") {
    distractors.add("1/4");
    distractors.add("2/2");
    distractors.add("3/4");
  }

  // Ensure distractors don't include correct answer
  distractors.delete(correctAnswer);

  // Fallbacks if we need more options
  const fallbackList = [
    `${dividend}/${divisor}`,
    `${divisor}/${dividend}`,
    `${whole + 2} ½`,
    `${numerator + 2}/${denominator}`,
    `3/5`, `2/3`, `1/2`, `4/5`
  ];

  for (const item of fallbackList) {
    if (distractors.size >= 3) break;
    if (item !== correctAnswer) distractors.add(item);
  }

  const result = Array.from(distractors).slice(0, 3);
  return result;
}

export function generateWorldQuestions(worldId, count = 10) {
  // Filter templates for world or fallback to all
  let templates = questionTemplates.filter(t => t.worldId === worldId);
  if (templates.length === 0) templates = questionTemplates;

  const questions = [];
  for (let i = 0; i < count; i++) {
    const template = templates[i % templates.length];
    const generated = template.generate();
    const distractors = generateDistractors(generated.correctAnswer, generated);

    const allOptions = shuffleArray([
      { text: generated.correctAnswer, isCorrect: true },
      ...distractors.map(d => ({ text: d, isCorrect: false }))
    ]);

    questions.push({
      id: `${worldId}_q_${i + 1}`,
      questionNumber: i + 1,
      questionText: generated.questionText,
      correctAnswer: generated.correctAnswer,
      options: allOptions,
      meta: generated
    });
  }

  return questions;
}
