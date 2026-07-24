import { audioMap } from './audioMap';

let currentAudio = null;
let isAudioMuted = false;
let pausedAudioInfo = null;

export function setMuteState(muted) {
  isAudioMuted = muted;

  if (muted) {
    // Save state on mute
    if (currentAudio) {
      try {
        pausedAudioInfo = {
          src: currentAudio.src,
          currentTime: currentAudio.currentTime
        };
        currentAudio.pause();
      } catch (e) {
        // ignore
      }
    }
  } else {
    // Resume state on unmute
    if (pausedAudioInfo && pausedAudioInfo.src) {
      try {
        const audio = new Audio(pausedAudioInfo.src);
        audio.currentTime = pausedAudioInfo.currentTime || 0;
        currentAudio = audio;
        audio.play().catch(err => console.warn("Unmute play error:", err));
        audio.onended = () => {
          if (currentAudio === audio) currentAudio = null;
          pausedAudioInfo = null;
        };
      } catch (e) {
        console.warn("Resume audio error:", e);
      }
    }
  }
}

export function isMuted() {
  return isAudioMuted;
}

// Stop any currently playing audio immediately to guarantee NO OVERLAP when skipping sections/phases
export function stopAudio() {
  pausedAudioInfo = null;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {
      // ignore
    }
    currentAudio = null;
  }
}

// Formatter for natural ElevenLabs math pronunciation
function formatForPronunciation(text) {
  if (!text) return "";
  return text
    .replace(/[*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰]/g, '')
    .replace(/\b1 ¾\b/g, "1 and 3 fourths")
    .replace(/\b2 ½\b/g, "2 and a half")
    .replace(/\b1 ⅔\b/g, "1 and 2 thirds")
    .replace(/\b7\/4\b/g, "7 fourths")
    .replace(/\b9\/4\b/g, "9 fourths")
    .replace(/\b5\/3\b/g, "5 thirds")
    .replace(/\b3\/5\b/g, "3 fifths")
    .replace(/\b1\/3\b/g, "one third")
    .replace(/\b1\/6\b/g, "one sixth")
    .replace(/\b1\/2\b/g, "one half")
    .replace(/ ÷ /g, " divided by ")
    .replace(/ = /g, " equals ")
    .replace(/\ba ÷ b = a\/b\b/g, "a divided by b equals a over b")
    .trim();
}

export async function speakText(text, onEndCallback) {
  if (!text) return;
  
  // 1. Immediately stop any currently playing audio track to prevent any overlap
  stopAudio();

  if (isAudioMuted) return;

  const cleanText = text.replace(/[*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰]/g, '').trim();

  // 2. Check pre-generated ElevenLabs audio map
  if (audioMap[cleanText]) {
    const audioPath = `/assets/audio/${audioMap[cleanText]}`;
    try {
      const audio = new Audio(audioPath);
      currentAudio = audio;
      audio.play().catch(e => {
        console.warn("Pre-generated audio play failed:", e);
      });
      audio.onended = () => {
        if (currentAudio === audio) currentAudio = null;
        if (onEndCallback) onEndCallback();
      };
      return;
    } catch (err) {
      console.warn("Audio load error:", err);
    }
  }

  // 3. Dynamic ElevenLabs TTS Fetch (Voice ID: Xb7hH8MSUJpSbSDYk0k2 - Alice)
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY || "sk_45ca46876d7388b8f9039bd913169d0a677d388ca2606ec2";
  const voiceId = import.meta.env.VITE_ELEVENLABS_VOICE_ID || "Xb7hH8MSUJpSbSDYk0k2";

  if (apiKey && voiceId) {
    try {
      const spokenText = formatForPronunciation(cleanText);
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": apiKey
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
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        currentAudio = audio;
        audio.play();
        audio.onended = () => {
          if (currentAudio === audio) currentAudio = null;
          URL.revokeObjectURL(url);
          if (onEndCallback) onEndCallback();
        };
        return;
      }
    } catch (e) {
      console.warn("ElevenLabs dynamic fetch error:", e);
    }
  }
}
