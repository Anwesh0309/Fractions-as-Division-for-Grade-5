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
        highlightChip: "✨ \"How much ribbon does each box get?\" ✨",
        mascotComment: "Let's help Alex and Mia measure the ribbon! 🎗️",
        fullText: "The Craft Workshop Project. Alex and Mia have 7 metres of colorful ribbon to share equally among 4 craft gift boxes. They wonder how much ribbon each box gets. How much ribbon does each box get? Let's help Alex and Mia measure the ribbon!",
        imageUrl: "/assets/images/story/panel_1.png",
        visualType: "ribbon_measure",
        data: { total: 7, parts: 4 }
      },
      {
        panelIndex: 2,
        title: "Cutting into Equal Bar Models",
        paragraph: "Alex lays the ribbon out and divides it into 4 equal lengths using a bar model. Each box receives 7/4 metres — which is more than 1 whole metre!",
        highlightChip: "✨ 7 divided by 4 equals 7/4 metres ✨",
        mascotComment: "Look at the bar model — each box gets 7 fourths!",
        fullText: "Cutting into Equal Bar Models. Alex lays the ribbon out and divides it into 4 equal lengths using a bar model. Each box receives 7/4 metres — which is more than 1 whole metre! 7 divided by 4 equals 7/4 metres. Look at the bar model — each box gets 7 fourths!",
        imageUrl: "/assets/images/story/panel_2.png",
        visualType: "bar_model_split",
        data: { dividend: 7, divisor: 4, fractionStr: "7/4" }
      },
      {
        panelIndex: 3,
        title: "Converting to Mixed Numbers",
        paragraph: "Mia notices that 7/4 can be grouped into 1 whole metre and 3/4 of another metre. So 7/4 is equal to 1 ¾ metres per box!",
        highlightChip: "✨ 7/4 metres = 1 ¾ metres ✨",
        mascotComment: "Grouping 4 fourths makes 1 whole box metre!",
        fullText: "Converting to Mixed Numbers. Mia notices that 7/4 can be grouped into 1 whole metre and 3/4 of another metre. So 7/4 is equal to 1 ¾ metres per box! 7/4 metres = 1 ¾ metres. Grouping 4 fourths makes 1 whole box metre!",
        imageUrl: "/assets/images/story/panel_3.png",
        visualType: "mixed_number_group",
        data: { whole: 1, remNumerator: 3, remDenominator: 4 }
      },
      {
        panelIndex: 4,
        title: "The Division Shortcut!",
        paragraph: "Alex writes the number sentence: 7 ÷ 4 = 7/4 = 1 ¾. He celebrates discovering the rule: division always gives us a fraction!",
        highlightChip: "✨ Division Rule: a ÷ b = a/b ✨",
        mascotComment: "Awesome discovery! Division and fractions are the exact same thing!",
        fullText: "The Division Shortcut! Alex writes the number sentence: 7 ÷ 4 = 7/4 = 1 ¾. He celebrates discovering the rule: division always gives us a fraction! Division Rule: a ÷ b = a/b. Awesome discovery! Division and fractions are the exact same thing!",
        imageUrl: "/assets/images/story/panel_4.png",
        visualType: "number_sentence_card",
        data: { sentence: "7 ÷ 4 = 7/4 = 1 ¾" }
      }
    ]
  }
];
