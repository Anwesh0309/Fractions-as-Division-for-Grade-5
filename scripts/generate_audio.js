import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || "sk_45ca46876d7388b8f9039bd913169d0a677d388ca2606ec2";
const VOICE_ID = process.env.VITE_ELEVENLABS_VOICE_ID || "Xb7hH8MSUJpSbSDYk0k2";

const phrasesToGenerate = [
  "3 friends (Alex, Emma, and Lucas) want to share 4 chocolate bars equally. How much chocolate does each friend get?",
  "What if the bars can't be split into whole pieces?",
  "Mia has 7 metres of colorful ribbon to decorate 4 gift boxes equally. How much ribbon does each gift box receive?",
  "Oliver baked 5 fresh blueberry pies to share among 2 school picnic tables. How many pies does each table get?",
  "Noah has 3 litres of fresh orange juice to pour equally into 5 tall glasses. How much juice goes into each glass?",
  "Alex and Mia have 7 metres of colorful ribbon to share equally among 4 craft gift boxes. They wonder how much ribbon each box gets.",
  "Alex lays the ribbon out and divides it into 4 equal lengths using a bar model. Each box receives 7/4 metres — which is more than 1 whole metre!",
  "Mia notices that 7/4 can be grouped into 1 whole metre and 3/4 of another metre. So 7/4 is equal to 1 ¾ metres per box!",
  "Alex writes the number sentence: 7 ÷ 4 = 7/4 = 1 ¾. He celebrates discovering the rule: division always gives us a fraction!",
  "Awesome fair sharing! You completed the learning journey!",
  "Great job! You earned three stars!"
];

async function generateAudioFiles() {
  const outputDir = path.join(__dirname, '../public/assets/audio');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const audioMap = {};
  console.log(`Starting ElevenLabs TTS Audio Generation with Voice ID ${VOICE_ID}...`);

  for (let i = 0; i < phrasesToGenerate.length; i++) {
    const text = phrasesToGenerate[i];
    const cleanText = text.replace(/[*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰]/g, '').trim();
    const fileName = `narration_${i + 1}.mp3`;
    const filePath = path.join(outputDir, fileName);

    console.log(`Generating audio [${i + 1}/${phrasesToGenerate.length}]: "${cleanText.substring(0, 30)}..."`);

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": API_KEY
        },
        body: JSON.stringify({
          text: cleanText,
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
        audioMap[cleanText] = fileName;
        console.log(`Saved: ${fileName}`);
      } else {
        const errText = await response.text();
        console.warn(`Failed for item ${i + 1}:`, errText);
      }
    } catch (e) {
      console.error(`Error generating item ${i + 1}:`, e.message);
    }

    await new Promise(r => setTimeout(r, 500));
  }

  const mapFileContent = `// Auto-generated audio lookup map\nexport const audioMap = ${JSON.stringify(audioMap, null, 2)};\n`;
  fs.writeFileSync(path.join(__dirname, '../src/utils/audioMap.js'), mapFileContent);
  console.log("Audio generation script finished successfully!");
}

generateAudioFiles().catch(err => console.error("Generation error:", err));
