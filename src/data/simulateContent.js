export const simulateStations = [
  {
    id: "A",
    name: "Bar Splitter",
    icon: "🍫",
    subtitle: "Drag the slider to partition whole bars into equal fraction pieces!",
    instruction: "Split the whole bars equally and see how a ÷ b becomes a fraction!",
    defaultDividend: 7,
    defaultDivisor: 4,
    minDividend: 3,
    maxDividend: 12,
    minDivisor: 2,
    maxDivisor: 6
  },
  {
    id: "B",
    name: "Pizza Fair-Share",
    icon: "🍕",
    subtitle: "Share whole pizzas fairly among friends and inspect leftover slices!",
    instruction: "Distribute pizzas to friends and see how leftovers become fractions!",
    defaultDividend: 5,
    defaultDivisor: 3,
    minDividend: 2,
    maxDividend: 10,
    minDivisor: 2,
    maxDivisor: 5
  },
  {
    id: "C",
    name: "Fraction Slider",
    icon: "🎚️",
    subtitle: "Live slider changing dividend & divisor — watch a ÷ b = a/b update live!",
    instruction: "Adjust the dividend and divisor sliders to watch instant fraction simplification!",
    defaultDividend: 8,
    defaultDivisor: 6,
    minDividend: 1,
    maxDividend: 15,
    minDivisor: 2,
    maxDivisor: 8
  },
  {
    id: "D",
    name: "Spot the Slip-Up",
    icon: "🔎",
    subtitle: "Find the conceptual error in the worked math problem!",
    instruction: "Tap on the incorrect step below to spot the error and reveal the correct rule!",
    problems: [
      {
        id: "slip_01",
        questionText: "Lucas solved 9 ÷ 4 and wrote:",
        steps: [
          { text: "Step 1: Write division as a fraction: 9 ÷ 4 = 9/4", isError: false },
          { text: "Step 2: Convert 9/4 to mixed number: 9/4 = 2 ½", isError: true, correction: "9 ÷ 4 = 2 with remainder 1, so 9/4 = 2 ¼ (not 2 ½)!" },
          { text: "Step 3: Final answer = 2 ½", isError: false }
        ]
      },
      {
        id: "slip_02",
        questionText: "Emma solved 3 ÷ 5 and wrote:",
        steps: [
          { text: "Step 1: Write division as fraction: 3 ÷ 5 = 5/3", isError: true, correction: "3 ÷ 5 means dividend 3 is the numerator: 3 ÷ 5 = 3/5 (not 5/3)!" },
          { text: "Step 2: 5/3 = 1 ⅔", isError: false },
          { text: "Step 3: Final answer = 1 ⅔", isError: false }
        ]
      },
      {
        id: "slip_03",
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
