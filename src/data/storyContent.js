export const storyArcs = [
  {
    id: "arc_ribbon",
    title: "Alex & Mia's Ribbon Sharing",
    subtitle: "Discovering how whole numbers divide into fractions",
    panels: [
      {
        panelIndex: 1,
        title: "The Craft Workshop Project",
        paragraph: "Alex and Mia have 7 metres of colorful ribbon to share equally among 4 craft gift boxes. They wonder how much ribbon each box gets.",
        highlightChip: "💡 How do we split 7 metres among 4 boxes?",
        mascotComment: "Let's help Alex and Mia measure the ribbon!",
        visualType: "ribbon_measure",
        data: { total: 7, parts: 4 }
      },
      {
        panelIndex: 2,
        title: "Cutting into Equal Bar Models",
        paragraph: "Alex lays the ribbon out and divides it into 4 equal lengths using a bar model. Each box receives 7/4 metres — which is more than 1 whole metre!",
        highlightChip: "✂️ 7 divided by 4 equals 7/4 metres",
        mascotComment: "Look at the bar model — each box gets 7 fourths!",
        visualType: "bar_model_split",
        data: { dividend: 7, divisor: 4, fractionStr: "7/4" }
      },
      {
        panelIndex: 3,
        title: "Converting to Mixed Numbers",
        paragraph: "Mia notices that 7/4 can be grouped into 1 whole metre and 3/4 of another metre. So 7/4 is equal to 1 ¾ metres per box!",
        highlightChip: "✨ 7/4 metres = 1 ¾ metres",
        mascotComment: "Grouping 4 fourths makes 1 whole box metre!",
        visualType: "mixed_number_group",
        data: { whole: 1, remNumerator: 3, remDenominator: 4 }
      },
      {
        panelIndex: 4,
        title: "The Division Shortcut!",
        paragraph: "Alex writes the number sentence: 7 ÷ 4 = 7/4 = 1 ¾. He celebrates discovering the rule: division always gives us a fraction!",
        highlightChip: "🎉 Division Rule: a ÷ b = a/b",
        mascotComment: "Awesome discovery! Division and fractions are the exact same thing!",
        visualType: "number_sentence_card",
        data: { sentence: "7 ÷ 4 = 7/4 = 1 ¾" }
      }
    ]
  },
  {
    id: "arc_pies",
    title: "Emma's Bakery Sharing",
    subtitle: "Dividing wholes into mixed numbers at the bakery",
    panels: [
      {
        panelIndex: 1,
        title: "Fresh Baked Pies",
        paragraph: "Emma baked 5 delicious strawberry pies at her bakery. She needs to share them equally among 3 customer orders.",
        highlightChip: "🥧 5 pies shared among 3 customers",
        mascotComment: "Fresh pies smell amazing! Let's slice them up!",
        visualType: "pie_counter",
        data: { total: 5, customers: 3 }
      },
      {
        panelIndex: 2,
        title: "Fair-Share Slicing",
        paragraph: "Emma cuts each pie into 3 equal slices. With 5 pies, she has 15 slices in total. Each customer receives 5 slices of 1/3 size, which is 5/3.",
        highlightChip: "🔪 5 ÷ 3 = 5/3 of a pie per person",
        mascotComment: "Every customer gets 5 third-slices!",
        visualType: "pie_slice_grid",
        data: { fractionStr: "5/3" }
      },
      {
        panelIndex: 3,
        title: "Expressing as a Mixed Number",
        paragraph: "Emma packs 1 whole pie for each customer, and puts 2/3 of a pie in each box. So 5/3 is equal to 1 ⅔ pies!",
        highlightChip: "📦 5/3 = 1 ⅔ pies per customer box",
        mascotComment: "1 whole pie plus 2 leftover third-slices!",
        visualType: "packed_boxes",
        data: { whole: 1, remNum: 2, remDen: 3 }
      },
      {
        panelIndex: 4,
        title: "Mastering the Fraction Rule",
        paragraph: "Emma records her recipe log: 5 ÷ 3 = 5/3 = 1 ⅔. Any division problem a ÷ b can be written directly as the fraction a/b!",
        highlightChip: "✨ 5 ÷ 3 = 5/3 = 1 ⅔",
        mascotComment: "You got it, Emma! Division is just fraction sharing!",
        visualType: "formula_banner",
        data: { sentence: "5 ÷ 3 = 5/3 = 1 ⅔" }
      }
    ]
  },
  {
    id: "arc_juice",
    title: "Lucas & Oliver's Juice Pitcher",
    subtitle: "Dividing a proper fraction by a whole number",
    panels: [
      {
        panelIndex: 1,
        title: "Half a Pitcher of Lemonade",
        paragraph: "Lucas has 1/2 pitcher of cold lemonade left after soccer practice. He wants to share it equally with Oliver.",
        highlightChip: "🍋 1/2 pitcher divided between 2 friends",
        mascotComment: "How much lemonade does each friend get?",
        visualType: "pitcher_half",
        data: { fractionStr: "1/2" }
      },
      {
        panelIndex: 2,
        title: "Splitting the Half into Equal Parts",
        paragraph: "Lucas pours the 1/2 pitcher equally into 2 glasses. Dividing 1/2 by 2 splits the half into 2 quarter-sized glasses.",
        highlightChip: "🥤 (1/2) ÷ 2 = 1/4 pitcher per glass",
        mascotComment: "Dividing a fraction gives smaller fraction pieces!",
        visualType: "glasses_split",
        data: { sentence: "1/2 ÷ 2 = 1/4" }
      },
      {
        panelIndex: 3,
        title: "The Fraction Division Model",
        paragraph: "Oliver draws a area model: (1/2) ÷ 2 is the same as 1/2 × 1/2, which equals 1/4 of the whole pitcher.",
        highlightChip: "📐 (1/2) ÷ 2 = 1/2 × 1/2 = 1/4",
        mascotComment: "Multiplying by 1/2 is the same as dividing by 2!",
        visualType: "area_model_split",
        data: { num: 1, den: 4 }
      },
      {
        panelIndex: 4,
        title: "Ready for the Simulation!",
        paragraph: "Now Lucas and Oliver understand how whole numbers and fractions divide! Next, let's explore hands-on interactive simulations!",
        highlightChip: "🚀 Ready to test interactive manipulatives!",
        mascotComment: "To the Simulation Station!",
        visualType: "ready_launch",
        data: {}
      }
    ]
  }
];
