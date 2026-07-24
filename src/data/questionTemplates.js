import { randInt, divideToFraction, formatFractionText } from '../engine/fractionMath';

const names = ["Alex", "Emma", "Lucas", "Oliver", "Mia", "Noah", "Sophia", "Ethan", "Mason", "Ava", "Liam", "Isabella", "Charlotte", "Benjamin", "Henry", "Harper"];

function pickName() {
  return names[Math.floor(Math.random() * names.length)];
}

export const questionTemplates = [
  // World 1: Whole ÷ Whole → Fraction (Foundational)
  {
    id: "w1_t01",
    worldId: 1,
    generate: () => {
      const name = pickName();
      const dividend = randInt(3, 8);
      const divisor = randInt(2, 5);
      const isWholeMultiple = dividend % divisor === 0;
      const actualDivisor = isWholeMultiple ? divisor + 1 : divisor;
      const res = divideToFraction(dividend, actualDivisor);
      const text = `${name} wants to share ${dividend} pizzas equally among ${actualDivisor} friends. Express the amount each friend gets as a fraction.`;
      const correct = `${res.numerator}/${res.denominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        dividend,
        divisor: actualDivisor,
        numerator: res.numerator,
        denominator: res.denominator,
        type: "fraction"
      };
    }
  },
  {
    id: "w1_t02",
    worldId: 1,
    generate: () => {
      const dividend = randInt(4, 9);
      const divisor = randInt(3, 7);
      const actualDivisor = dividend === divisor ? divisor + 1 : divisor;
      const res = divideToFraction(dividend, actualDivisor);
      const text = `Express the division statement ${dividend} ÷ ${actualDivisor} as a fraction in simplest form.`;
      const correct = `${res.numerator}/${res.denominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        dividend,
        divisor: actualDivisor,
        numerator: res.numerator,
        denominator: res.denominator,
        type: "fraction"
      };
    }
  },
  {
    id: "w1_t03",
    worldId: 1,
    generate: () => {
      const name = pickName();
      const dividend = randInt(2, 5);
      const divisor = randInt(6, 9);
      const res = divideToFraction(dividend, divisor);
      const text = `${name} has ${dividend} litres of water to fill ${divisor} small bottles equally. What fraction of a litre is in each bottle?`;
      const correct = `${res.numerator}/${res.denominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        dividend,
        divisor,
        numerator: res.numerator,
        denominator: res.denominator,
        type: "fraction"
      };
    }
  },

  // World 2: Whole ÷ Whole → Mixed Number
  {
    id: "w2_t01",
    worldId: 2,
    generate: () => {
      const name = pickName();
      const divisor = randInt(2, 5);
      const whole = randInt(1, 3);
      const remainder = randInt(1, divisor - 1);
      const dividend = whole * divisor + remainder;
      const res = divideToFraction(dividend, divisor);
      const text = `${name} shares ${dividend} chocolate bars equally among ${divisor} friends. Write the answer as a mixed number.`;
      const correct = `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        dividend,
        divisor,
        whole: res.whole,
        numerator: res.remainderNumerator,
        denominator: res.remainderDenominator,
        type: "mixed"
      };
    }
  },
  {
    id: "w2_t02",
    worldId: 2,
    generate: () => {
      const dividend = randInt(7, 13);
      const divisor = randInt(3, 5);
      const res = divideToFraction(dividend, divisor);
      const text = `Convert ${dividend} ÷ ${divisor} into a mixed number in simplest form.`;
      const correct = res.isMixed ? `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}` : `${res.numerator}/${res.denominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        dividend,
        divisor,
        whole: res.whole,
        numerator: res.remainderNumerator,
        denominator: res.remainderDenominator,
        type: "mixed"
      };
    }
  },

  // World 3: Simplifying Fraction Answers
  {
    id: "w3_t01",
    worldId: 3,
    generate: () => {
      const name = pickName();
      const mult = randInt(2, 3);
      const numBase = randInt(2, 4);
      const denBase = randInt(5, 7);
      const dividend = numBase * mult;
      const divisor = denBase * mult;
      const res = divideToFraction(dividend, divisor);
      const text = `${name} has ${dividend} meters of ribbon for ${divisor} craft boxes. Express ${dividend} ÷ ${divisor} as a fraction in SIMPLEST form.`;
      const correct = `${res.numerator}/${res.denominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        dividend,
        divisor,
        unsimplified: `${dividend}/${divisor}`,
        numerator: res.numerator,
        denominator: res.denominator,
        type: "simplify"
      };
    }
  },

  // World 4: Proper Fraction ÷ Whole Number
  {
    id: "w4_t01",
    worldId: 4,
    generate: () => {
      const name = pickName();
      const origNum = 1;
      const origDen = randInt(2, 4);
      const wNum = randInt(2, 4);
      const finalDen = origDen * wNum;
      const text = `${name} has ${origNum}/${origDen} of a pie and divides it equally among ${wNum} people. What fraction of the whole pie does each person get?`;
      const correct = `1/${finalDen}`;
      return {
        questionText: text,
        correctAnswer: correct,
        origNum,
        origDen,
        wNum,
        numerator: 1,
        denominator: finalDen,
        type: "fraction_div"
      };
    }
  },
  {
    id: "w4_t02",
    worldId: 4,
    generate: () => {
      const origNum = 3;
      const origDen = 4;
      const wNum = 3;
      const text = `Solve: (3/4) ÷ 3. Express your answer in simplest fraction form.`;
      const correct = "1/4";
      return {
        questionText: text,
        correctAnswer: correct,
        origNum,
        origDen,
        wNum,
        numerator: 1,
        denominator: 4,
        type: "fraction_div"
      };
    }
  },

  // World 5: Bakery Boxes (Mixed Number Interpretation)
  {
    id: "w5_t01",
    worldId: 5,
    generate: () => {
      const name = pickName();
      const dividend = randInt(11, 17);
      const divisor = 4;
      const res = divideToFraction(dividend, divisor);
      const text = `${name} bakes ${dividend} muffins and packs them into boxes of ${divisor}. How many full boxes and fraction of a box does ${name} fill?`;
      const correct = `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        dividend,
        divisor,
        type: "mixed"
      };
    }
  },

  // World 6: Fair-Share Farm
  {
    id: "w6_t01",
    worldId: 6,
    generate: () => {
      const name = pickName();
      const dividend = randInt(8, 14);
      const divisor = 3;
      const res = divideToFraction(dividend, divisor);
      const text = `On Fair-Share Farm, ${name} feeds ${dividend} kg of corn to ${divisor} cows equally. How many kg of corn does each cow get?`;
      const correct = `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        dividend,
        divisor,
        type: "mixed"
      };
    }
  },

  // World 7: Paper Strip Studio (Bar-Model Reading)
  {
    id: "w7_t01",
    worldId: 7,
    generate: () => {
      const dividend = 5;
      const divisor = 2;
      const text = `A bar model shows 5 whole paper strips divided into 2 equal parts. What fraction statement matches this model?`;
      const correct = "5 ÷ 2 = 5/2 = 2 ½";
      return {
        questionText: text,
        correctAnswer: correct,
        type: "sentence"
      };
    }
  },

  // World 8: Number Sentence Nook (Bidirectional Notation)
  {
    id: "w8_t01",
    worldId: 8,
    generate: () => {
      const dividend = randInt(5, 11);
      const divisor = randInt(3, 7);
      const text = `Which division expression is equivalent to the fraction ${dividend}/${divisor}?`;
      const correct = `${dividend} ÷ ${divisor}`;
      return {
        questionText: text,
        correctAnswer: correct,
        type: "notation"
      };
    }
  },

  // World 9: Remainder Rainforest
  {
    id: "w9_t01",
    worldId: 9,
    generate: () => {
      const name = pickName();
      const dividend = 10;
      const divisor = 4;
      const text = `${name} divides 10 coconut shells among 4 rainforest shelters. What is the remainder expressed as a simplified fraction?`;
      const correct = "2/4 = 1/2";
      return {
        questionText: text,
        correctAnswer: correct,
        type: "remainder"
      };
    }
  },

  // World 10: Fraction Finale Castle (Challenge Review)
  {
    id: "w10_t01",
    worldId: 10,
    generate: () => {
      const name = pickName();
      const dividend = 13;
      const divisor = 5;
      const res = divideToFraction(dividend, divisor);
      const text = `Final Castle Challenge: ${name} solves 13 ÷ 5. Express the result as a mixed number in simplest form.`;
      const correct = `${res.whole} ${res.remainderNumerator}/${res.remainderDenominator}`;
      return {
        questionText: text,
        correctAnswer: correct,
        type: "mixed"
      };
    }
  }
];
