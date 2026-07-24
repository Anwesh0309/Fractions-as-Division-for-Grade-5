export const simulateStations = [
  {
    id: "A",
    name: "Bar Splitter",
    icon: "🍫",
    subtitle: "Drag the slider to partition whole bars into equal fraction pieces!",
    instruction: "Split the whole bars equally and see how a ÷ b becomes a fraction!",
    questions: [
      { id: "a_q1", targetDividend: 7, targetDivisor: 4, initDividend: 5, initDivisor: 2, label: "Question 1 of 3: Set sliders to partition 7 bars into 4 parts" },
      { id: "a_q2", targetDividend: 9, targetDivisor: 5, initDividend: 6, initDivisor: 3, label: "Question 2 of 3: Set sliders to partition 9 bars into 5 parts" },
      { id: "a_q3", targetDividend: 11, targetDivisor: 3, initDividend: 4, initDivisor: 2, label: "Question 3 of 3: Set sliders to partition 11 bars into 3 parts" }
    ]
  },
  {
    id: "B",
    name: "Pizza Fair-Share",
    icon: "🍕",
    subtitle: "Share whole pizzas fairly among friends and inspect leftover slices!",
    instruction: "Distribute pizzas to friends and see how leftovers become fractions!",
    questions: [
      { id: "b_q1", targetDividend: 5, targetDivisor: 3, initDividend: 3, initDivisor: 2, label: "Question 1 of 3: Set sliders to share 5 pizzas among 3 friends" },
      { id: "b_q2", targetDividend: 7, targetDivisor: 4, initDividend: 4, initDivisor: 3, label: "Question 2 of 3: Set sliders to share 7 pizzas among 4 friends" },
      { id: "b_q3", targetDividend: 8, targetDivisor: 5, initDividend: 2, initDivisor: 2, label: "Question 3 of 3: Set sliders to share 8 pizzas among 5 friends" }
    ]
  },
  {
    id: "C",
    name: "Fraction Slider",
    icon: "🎚️",
    subtitle: "Drag the slider — watch the fraction update live!",
    instruction: "Adjust the dividend and divisor sliders to watch instant fraction simplification!",
    questions: [
      { id: "c_q1", targetDividend: 8, targetDivisor: 6, initDividend: 6, initDivisor: 2, label: "Question 1 of 3: Adjust sliders to solve 8 ÷ 6" },
      { id: "c_q2", targetDividend: 10, targetDivisor: 4, initDividend: 4, initDivisor: 2, label: "Question 2 of 3: Adjust sliders to solve 10 ÷ 4" },
      { id: "c_q3", targetDividend: 12, targetDivisor: 8, initDividend: 8, initDivisor: 4, label: "Question 3 of 3: Adjust sliders to solve 12 ÷ 8" }
    ]
  },
  {
    id: "D",
    name: "Spot the Slip-Up",
    icon: "🔎",
    subtitle: "Find the conceptual error in the worked math problem!",
    instruction: "Tap on the incorrect step below to spot the error and reveal the correct rule!",
    questions: [
      {
        id: "slip_01",
        label: "Question 1 of 3: Lucas solved 9 ÷ 4",
        questionText: "Lucas solved 9 ÷ 4 and wrote:",
        steps: [
          { text: "Step 1: Write division as a fraction: 9 ÷ 4 = 9/4", isError: false },
          { text: "Step 2: Convert 9/4 to mixed number: 9/4 = 2 ½", isError: true, correction: "9 ÷ 4 = 2 with remainder 1, so 9/4 = 2 ¼ (not 2 ½)!" },
          { text: "Step 3: Final answer = 2 ½", isError: false }
        ]
      },
      {
        id: "slip_02",
        label: "Question 2 of 3: Emma solved 3 ÷ 5",
        questionText: "Emma solved 3 ÷ 5 and wrote:",
        steps: [
          { text: "Step 1: Write division as fraction: 3 ÷ 5 = 5/3", isError: true, correction: "3 ÷ 5 means dividend 3 is the numerator: 3 ÷ 5 = 3/5 (not 5/3)!" },
          { text: "Step 2: 5/3 = 1 ⅔", isError: false },
          { text: "Step 3: Final answer = 1 ⅔", isError: false }
        ]
      },
      {
        id: "slip_03",
        label: "Question 3 of 3: Noah solved (1/3) ÷ 2",
        questionText: "Noah solved (1/3) ÷ 2 and wrote:",
        steps: [
          { text: "Step 1: (1/3) ÷ 2 = (1/3) × (2/1)", isError: true, correction: "Dividing by 2 means multiplying by 1/2: (1/3) ÷ 2 = (1/3) × (1/2) = 1/6!" },
          { text: "Step 2: (1/3) × 2 = 2/3", isError: false },
          { text: "Step 3: Final answer = 2/3", isError: false }
        ]
      }
    ]
  }
];
