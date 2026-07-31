import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { fixed100Questions } from '../src/data/fixed100Questions.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || "sk_45ca46876d7388b8f9039bd913169d0a677d388ca2606ec2";
const VOICE_ID = process.env.VITE_ELEVENLABS_VOICE_ID || "Xb7hH8MSUJpSbSDYk0k2";

// Perfect 100% pronunciation helper for math expressions
function formatForPronunciation(text) {
  if (!text) return "";
  return text
    // Strip emojis and non-speech symbols
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰🎗️"]/gu, '')
    // Mixed numbers with unicode fractions
    .replace(/\b1 ¾\b/g, "1 and 3 fourths")
    .replace(/\b2 ½\b/g, "2 and a half")
    .replace(/\b1 ⅔\b/g, "1 and 2 thirds")
    .replace(/\b2 ¼\b/g, "2 and 1 fourth")
    .replace(/\b3 ¾\b/g, "3 and 3 fourths")
    .replace(/\b3 ¼\b/g, "3 and 1 fourth")
    .replace(/\b2 ⅔\b/g, "2 and 2 thirds")
    .replace(/\b3 ⅔\b/g, "3 and 2 thirds")
    .replace(/\b3 ⅓\b/g, "3 and 1 third")
    .replace(/\b2 ⅘\b/g, "2 and 4 fifths")
    .replace(/\b3 ½\b/g, "3 and a half")
    .replace(/\b4 ¼\b/g, "4 and 1 fourth")
    .replace(/\b4 ¾\b/g, "4 and 3 fourths")
    .replace(/\b4 ½\b/g, "4 and a half")
    .replace(/\b5 ⅓\b/g, "5 and 1 third")
    .replace(/\b2 ⅗\b/g, "2 and 3 fifths")
    .replace(/\b2 ⅖\b/g, "2 and 2 fifths")
    .replace(/\b4 ⅔\b/g, "4 and 2 thirds")
    .replace(/\b3 ⅘\b/g, "3 and 4 fifths")
    .replace(/\b5 ½\b/g, "5 and a half")
    .replace(/\b5 ¼\b/g, "5 and 1 fourth")
    // Fraction expressions in parentheses or slash notation like (3/4) ÷ 3 or 7/4
    .replace(/\(3\/4\)/g, "3 fourths")
    .replace(/\(1\/4\)/g, "one fourth")
    .replace(/\(2\/5\)/g, "2 fifths")
    .replace(/\(4\/5\)/g, "4 fifths")
    .replace(/\(3\/5\)/g, "3 fifths")
    .replace(/\(1\/3\)/g, "one third")
    .replace(/\(1\/2\)/g, "one half")
    .replace(/\b7\/4\b/g, "7 fourths")
    .replace(/\b9\/4\b/g, "9 fourths")
    .replace(/\b5\/3\b/g, "5 thirds")
    .replace(/\b3\/5\b/g, "3 fifths")
    .replace(/\b2\/5\b/g, "2 fifths")
    .replace(/\b4\/7\b/g, "4 sevenths")
    .replace(/\b1\/2\b/g, "one half")
    .replace(/\b6\/7\b/g, "6 sevenths")
    .replace(/\b8\/5\b/g, "8 fifths")
    .replace(/\b3\/8\b/g, "3 eighths")
    .replace(/\b1\/4\b/g, "one fourth")
    .replace(/\b1\/6\b/g, "one sixth")
    .replace(/\b1\/8\b/g, "one eighth")
    .replace(/\b1\/9\b/g, "one ninth")
    .replace(/\b2\/3\b/g, "2 thirds")
    .replace(/\b1\/3\b/g, "one third")
    .replace(/\b11\/4\b/g, "11 fourths")
    .replace(/\b13\/6\b/g, "13 sixths")
    .replace(/\b15\/4\b/g, "15 fourths")
    .replace(/\b12\/16\b/g, "12 sixteenths")
    .replace(/\b4\/10\b/g, "4 tenths")
    .replace(/\b9\/12\b/g, "9 twelfths")
    .replace(/\b14\/4\b/g, "14 fourths")
    .replace(/ ÷ /g, " divided by ")
    .replace(/ = /g, " equals ")
    .replace(/\ba ÷ b = a\/b\b/g, "a divided by b equals a over b")
    .replace(/\ba\/b\b/g, "a over b")
    .trim();
}

// Compile all 100 questions from fixed100Questions across all 10 worlds
const questionTexts = [];
for (let w = 1; w <= 10; w++) {
  const worldList = fixed100Questions[w] || [];
  worldList.forEach(q => questionTexts.push(q.questionText));
}

// Module static narrations including popup feedback texts
const staticPhrases = [
  // Intro Phase Mascot Line
  "Hi! I'm Alex. Ready to share?",

  // Feedback Popups
  "That's Right! Keep it up!",
  "Not Quite! Let's try again",

  // Wonder Phase Scenarios
  "3 friends (Alex, Emma, and Lucas) want to share 4 chocolate bars equally. How much chocolate does each friend get?",
  "Mia has 7 metres of colorful ribbon to decorate 4 gift boxes equally. How much ribbon does each gift box receive?",
  "Oliver baked 5 fresh blueberry pies to share among 2 school picnic tables. How many pies does each table get?",
  "Noah has 3 litres of fresh orange juice to pour equally into 5 tall glasses. How much juice goes into each glass?",
  "Sophia and Ethan have 9 square meters of garden plot to split into 4 equal planting sections. What is the area of each section?",
  "Mason has 1/2 of a large pizza and wants to share it equally with his friend Ava. What fraction of the whole pizza does each friend get?",
  "Hmm... I wonder...",

  // Story Phase
  "Alex and Mia have 7 metres of colorful ribbon to share equally among 4 craft gift boxes. They wonder how much ribbon each box gets.",
  "Alex lays the ribbon out and divides it into 4 equal lengths using a bar model. Each box receives 7/4 metres — which is more than 1 whole metre!",
  "Mia notices that 7/4 can be grouped into 1 whole metre and 3/4 of another metre. So 7/4 is equal to 1 ¾ metres per box!",
  "Alex writes the number sentence: 7 ÷ 4 = 7/4 = 1 ¾. He celebrates discovering the rule: division always gives us a fraction!",

  // Simulate Phase Station Subtitles
  "Drag the slider to partition whole bars into equal fraction pieces!",
  "Share whole pizzas fairly among friends and inspect leftover slices!",
  "Drag the slider — watch the fraction update live!",
  "Find the conceptual error in the worked math problem!",
  "Question 1 of 3: Set sliders to partition 7 bars into 4 parts",
  "Question 2 of 3: Set sliders to partition 9 bars into 5 parts",
  "Question 3 of 3: Set sliders to partition 11 bars into 3 parts",
  "Question 1 of 3: Set sliders to share 5 pizzas among 3 friends",
  "Question 2 of 3: Set sliders to share 7 pizzas among 4 friends",
  "Question 3 of 3: Set sliders to share 8 pizzas among 5 friends",
  "Question 1 of 3: Adjust sliders to solve 8 ÷ 6",
  "Question 2 of 3: Adjust sliders to solve 10 ÷ 4",
  "Question 3 of 3: Adjust sliders to solve 12 ÷ 8",
  "Lucas solved 9 ÷ 4 and wrote:",
  "Emma solved 3 ÷ 5 and wrote:",
  "Noah solved (1/3) ÷ 2 and wrote:",

  // World Selection Entry Narration & Practice Mode
  "Now you have entered in the worlds zone. Here you will find 10 different worlds with 10 different questions!",
  "Out of hearts! Teleporting to world list.",
  "You lost all 3 hearts in this world.",

  // Reflect Phase
  "Journey Complete!",
  "Outstanding fair-sharing! You mastered Fractions as Division!",
  "Good start! Try again to improve!"
];

const phrasesToGenerate = Array.from(new Set([...questionTexts, ...staticPhrases]));

async function generateAudioFiles() {
  const outputDir = path.join(__dirname, '../public/assets/audio');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const audioMap = {};
  console.log(`Starting Fresh ElevenLabs TTS Generation for ${phrasesToGenerate.length} phrases with Voice ID ${VOICE_ID}...`);

  for (let i = 0; i < phrasesToGenerate.length; i++) {
    const rawText = phrasesToGenerate[i];
    const spokenText = formatForPronunciation(rawText);
    const fileName = `narration_${i + 1}.mp3`;
    const filePath = path.join(outputDir, fileName);

    const cleanKey = rawText.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰🎗️"]/gu, '').trim();

    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000) {
      audioMap[cleanKey] = fileName;
      continue;
    }

    console.log(`Generating audio [${i + 1}/${phrasesToGenerate.length}]: "${spokenText.substring(0, 35)}..."`);

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": API_KEY
        },
        body: JSON.stringify({
          text: spokenText,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.2
          }
        })
      });

      if (response.ok) {
        const buffer = await response.arrayBuffer();
        fs.writeFileSync(filePath, Buffer.from(buffer));
        audioMap[cleanKey] = fileName;
        console.log(`Saved: ${fileName}`);
      } else {
        const errText = await response.text();
        console.warn(`Failed for item ${i + 1}:`, errText);
      }
    } catch (e) {
      console.error(`Error generating item ${i + 1}:`, e.message);
    }

    await new Promise(r => setTimeout(r, 350));
  }

  const mapFileContent = `// Auto-generated audio lookup map\nexport const audioMap = ${JSON.stringify(audioMap, null, 2)};\n`;
  fs.writeFileSync(path.join(__dirname, '../src/utils/audioMap.js'), mapFileContent);
  console.log("Audio generation script finished successfully!");
}

generateAudioFiles().catch(err => console.error("Generation error:", err));
