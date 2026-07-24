/**
 * Math utilities for Fraction as Division (Grade 5)
 */

export function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

export function simplifyFraction(numerator, denominator) {
  if (denominator === 0) return { numerator: 0, denominator: 1 };
  const divisor = gcd(numerator, denominator);
  return {
    numerator: numerator / divisor,
    denominator: denominator / divisor,
    isSimplest: divisor === 1
  };
}

export function toMixedNumber(numerator, denominator) {
  if (denominator === 0) return { whole: 0, numerator: 0, denominator: 1 };
  const whole = Math.floor(numerator / denominator);
  const remainder = numerator % denominator;
  const simplified = simplifyFraction(remainder, denominator);
  return {
    whole,
    numerator: simplified.numerator,
    denominator: simplified.denominator,
    hasRemainder: remainder > 0
  };
}

export function divideToFraction(dividend, divisor) {
  const simplified = simplifyFraction(dividend, divisor);
  const mixed = toMixedNumber(dividend, divisor);
  return {
    dividend,
    divisor,
    rawNumerator: dividend,
    rawDenominator: divisor,
    numerator: simplified.numerator,
    denominator: simplified.denominator,
    whole: mixed.whole,
    remainderNumerator: mixed.numerator,
    remainderDenominator: mixed.denominator,
    isMixed: mixed.whole > 0 && mixed.hasRemainder,
    isWhole: mixed.whole > 0 && !mixed.hasRemainder
  };
}

export function formatFractionText(numerator, denominator, opts = { mixed: true }) {
  if (denominator === 1) return `${numerator}`;
  if (opts.mixed && numerator > denominator) {
    const mixed = toMixedNumber(numerator, denominator);
    if (mixed.numerator === 0) return `${mixed.whole}`;
    return `${mixed.whole} ${mixed.numerator}/${mixed.denominator}`;
  }
  const simp = simplifyFraction(numerator, denominator);
  return `${simp.numerator}/${simp.denominator}`;
}

export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shuffleArray(arr) {
  const res = [...arr];
  for (let i = res.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [res[i], res[j]] = [res[j], res[i]];
  }
  return res;
}
