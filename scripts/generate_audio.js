import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || "sk_45ca46876d7388b8f9039bd913169d0a677d388ca2606ec2";
const VOICE_ID = process.env.VITE_ELEVENLABS_VOICE_ID || "Xb7hH8MSUJpSbSDYk0k2";

// Perfect pronunciation helper for math expressions
function formatForPronunciation(text) {
  if (!text) return "";
  return text
    .replace(/[*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰]/g, '')
    .replace(/\b1 ¾\b/g, "1 and 3 fourths")
    .replace(/\b2 ½\b/g, "2 and a half")
    .replace(/\b1 ⅔\b/g, "1 and 2 thirds")
    .replace(/\b2 ¼\b/g, "2 and 1 fourth")
    .replace(/\b7\/4\b/g, "7 fourths")
    .replace(/\b9\/4\b/g, "9 fourths")
    .replace(/\b5\/3\b/g, "5 thirds")
    .replace(/\b3\/5\b/g, "3 fifths")
    .replace(/\b1\/3\b/g, "one third")
    .replace(/\b1\/6\b/g, "one sixth")
    .replace(/\b1\/2\b/g, "one half")
    .replace(/\b1\/4\b/g, "one fourth")
    .replace(/ ÷ /g, " divided by ")
    .replace(/ = /g, " equals ")
    .replace(/\ba ÷ b = a\/b\b/g, "a divided by b equals a over b")
    .trim();
}

// Complete list of module phrases for pre-generated ElevenLabs audio
const phrasesToGenerate = [
  // Wonder Phase Scenarios
  "3 friends (Alex, Emma, and Lucas) want to share 4 chocolate bars equally. How much chocolate does each friend get?",
  "What if the bars can't be split into whole pieces?",
  "Mia has 7 metres of colorful ribbon to decorate 4 gift boxes equally. How much ribbon does each gift box receive?",
  "Will each box get more or less than 1 metre of ribbon?",
  "Oliver baked 5 fresh blueberry pies to share among 2 school picnic tables. How many pies does each table get?",
  "Can we divide 5 wholes by 2 without any leftovers?",
  "Noah has 3 litres of fresh orange juice to pour equally into 5 tall glasses. How much juice goes into each glass?",
  "Is each glass filled more or less than 1 full litre?",
  "Sophia and Ethan have 9 square meters of garden plot to split into 4 equal planting sections. What is the area of each section?",
  "How do we write 9 ÷ 4 as a fraction and mixed number?",
  "Mason has 1/2 of a large pizza and wants to share it equally with his friend Ava. What fraction of the whole pizza does each friend get?",
  "What happens when you divide a fraction by a whole number?",
  "Hmm... I wonder...",

  // Story Phase
  "Alex and Mia have 7 metres of colorful ribbon to share equally among 4 craft gift boxes. They wonder how much ribbon each box gets.",
  "Alex lays the ribbon out and divides it into 4 equal lengths using a bar model. Each box receives 7/4 metres — which is more than 1 whole metre!",
  "Mia notices that 7/4 can be grouped into 1 whole metre and 3/4 of another metre. So 7/4 is equal to 1 ¾ metres per box!",
  "Alex writes the number sentence: 7 ÷ 4 = 7/4 = 1 ¾. He celebrates discovering the rule: division always gives us a fraction!",

  // Simulate Phase Station Subtitles
  "Drag the slider — watch the equal bar partition update live!",
  "Share whole pizzas fairly among friends and inspect leftover slices!",
  "Drag the slider — watch the fraction update live!",
  "Find the conceptual error in the worked math problem!",

  // World Selection Entry Narration
  "Now you have entered in the worlds zone. Here you will find 10 different worlds with 10 different questions!",

  // Feedback & Celebrations
  "Correct! 🎉",
  "Awesome job! That's correct!",
  "Not quite!",
  "Out of hearts! Teleporting to world list.",
  "You lost all 3 hearts in this world.",
  "Outstanding fair-sharing! You mastered Fractions as Division!",
  "Good start! Try again to improve!",
  "Journey Complete!",
  "All 10 Worlds Complete!",

  // Common Question Hints & Explanations
  "Remember: a ÷ b is written directly as the fraction a/b.",
  "Dividing whole numbers means numerator is the dividend and denominator is the divisor.",
  "Convert improper fraction to mixed number by dividing numerator by denominator.",
  "Great detective work! Step correctly identified."
];

async function generateAudioFiles() {
  const outputDir = path.join(__dirname, '../public/assets/audio');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const audioMap = {};
  console.log(`Starting ElevenLabs TTS Audio Generation with Voice ID ${VOICE_ID}...`);

  for (let i = 0; i < phrasesToGenerate.length; i++) {
    const rawText = phrasesToGenerate[i];
    const spokenText = formatForPronunciation(rawText);
    const fileName = `narration_${i + 1}.mp3`;
    const filePath = path.join(outputDir, fileName);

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
        audioMap[rawText.replace(/[*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰]/g, '').trim()] = fileName;
        console.log(`Saved: ${fileName}`);
      } else {
        const errText = await response.text();
        console.warn(`Failed for item ${i + 1}:`, errText);
      }
    } catch (e) {
      console.error(`Error generating item ${i + 1}:`, e.message);
    }

    await new Promise(r => setTimeout(r, 400));
  }

  const mapFileContent = `// Auto-generated audio lookup map\nexport const audioMap = ${JSON.stringify(audioMap, null, 2)};\n`;
  fs.writeFileSync(path.join(__dirname, '../src/utils/audioMap.js'), mapFileContent);
  console.log("Audio generation script finished successfully!");
}

generateAudioFiles().catch(err => console.error("Generation error:", err));
