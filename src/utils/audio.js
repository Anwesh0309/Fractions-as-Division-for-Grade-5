import { audioMap } from './audioMap';

let currentAudio = null;
let activeFetchController = null;
let currentRequestId = 0;
let isAudioMuted = false;
let pausedAudioInfo = null;

export function setMuteState(muted) {
  isAudioMuted = muted;

  if (muted) {
    stopAudio();
  } else {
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

// Stop any currently playing audio immediately and abort any pending fetches to guarantee ZERO OVERLAP
export function stopAudio() {
  pausedAudioInfo = null;
  currentRequestId++; // Invalidate pending async calls

  if (activeFetchController) {
    try {
      activeFetchController.abort();
    } catch (e) {
      // ignore
    }
    activeFetchController = null;
  }

  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio.src = '';
    } catch (e) {
      // ignore
    }
    currentAudio = null;
  }
}

function cleanTextForMap(text) {
  if (!text) return "";
  return text
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰🎗️"]/gu, '')
    .trim();
}

// Formatter for natural ElevenLabs math pronunciation
function formatForPronunciation(text) {
  if (!text) return "";
  return text
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰🎗️"]/gu, '')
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

  // 1. Immediately stop any currently playing or pending audio track
  stopAudio();

  if (isAudioMuted) return;

  const requestId = currentRequestId;
  const cleanKey = cleanTextForMap(text);

  // 2. Check pre-generated ElevenLabs audio map first
  if (audioMap[cleanKey]) {
    const audioPath = `/assets/audio/${audioMap[cleanKey]}`;
    try {
      const audio = new Audio(audioPath);
      if (requestId !== currentRequestId || isAudioMuted) return;

      currentAudio = audio;
      audio.play().catch(e => {
        console.warn("Pre-generated audio play failed:", e);
      });
      audio.onended = () => {
        if (currentAudio === audio) currentAudio = null;
        if (onEndCallback && requestId === currentRequestId) onEndCallback();
      };
      return;
    } catch (err) {
      console.warn("Audio load error:", err);
    }
  }

  // 3. Dynamic ElevenLabs TTS Fetch (with cancellation guard)
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY || "sk_45ca46876d7388b8f9039bd913169d0a677d388ca2606ec2";
  const voiceId = import.meta.env.VITE_ELEVENLABS_VOICE_ID || "Xb7hH8MSUJpSbSDYk0k2";

  if (apiKey && voiceId) {
    try {
      const controller = new AbortController();
      activeFetchController = controller;

      const spokenText = formatForPronunciation(cleanKey);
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
        }),
        signal: controller.signal
      });

      activeFetchController = null;

      if (requestId !== currentRequestId || isAudioMuted) return;

      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);

        if (requestId !== currentRequestId || isAudioMuted) {
          URL.revokeObjectURL(url);
          return;
        }

        currentAudio = audio;
        audio.play();
        audio.onended = () => {
          if (currentAudio === audio) currentAudio = null;
          URL.revokeObjectURL(url);
          if (onEndCallback && requestId === currentRequestId) onEndCallback();
        };
        return;
      }
    } catch (e) {
      if (e.name !== 'AbortError') {
        console.warn("ElevenLabs dynamic fetch error:", e);
      }
    }
  }
}
