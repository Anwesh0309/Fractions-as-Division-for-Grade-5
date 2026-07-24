import { audioMap } from './audioMap';

let currentAudio = null;
let isAudioMuted = false;

export function setMuteState(muted) {
  isAudioMuted = muted;
  if (muted && currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
}

export function isMuted() {
  return isAudioMuted;
}

export function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export async function speakText(text, onEndCallback) {
  if (isAudioMuted || !text) return;
  stopAudio();

  const cleanText = text.replace(/[*_#✨💡🎉🍕🍫🎀🧃🍞🐔📏🔢🌴🏰]/g, '').trim();

  // 1. Check pre-generated audio map
  if (audioMap[cleanText]) {
    const audioPath = `/assets/audio/${audioMap[cleanText]}`;
    try {
      const audio = new Audio(audioPath);
      currentAudio = audio;
      audio.play().catch(e => {
        console.warn("Pre-generated audio play error, falling back:", e);
        fallbackSpeech(cleanText, onEndCallback);
      });
      audio.onended = () => {
        currentAudio = null;
        if (onEndCallback) onEndCallback();
      };
      return;
    } catch (err) {
      console.warn("Audio load error:", err);
    }
  }

  // 2. Dynamic ElevenLabs API Call (Voice ID: Xb7hH8MSUJpSbSDYk0k2)
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY || "sk_45ca46876d7388b8f9039bd913169d0a677d388ca2606ec2";
  const voiceId = import.meta.env.VITE_ELEVENLABS_VOICE_ID || "Xb7hH8MSUJpSbSDYk0k2";

  if (apiKey && voiceId) {
    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": apiKey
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
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        currentAudio = audio;
        audio.play();
        audio.onended = () => {
          currentAudio = null;
          URL.revokeObjectURL(url);
          if (onEndCallback) onEndCallback();
        };
        return;
      }
    } catch (e) {
      console.warn("ElevenLabs dynamic fetch failed, using browser synthesis:", e);
    }
  }

  // 3. Browser Speech Synthesis Fallback
  fallbackSpeech(cleanText, onEndCallback);
}

function fallbackSpeech(text, onEndCallback) {
  if (!('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.05;
  utterance.onend = () => {
    if (onEndCallback) onEndCallback();
  };
  window.speechSynthesis.speak(utterance);
}
