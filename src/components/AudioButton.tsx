import React, { useState } from 'react';
import { colors } from '@/theme';

// ─── Web Speech API ───────────────────────────────────────────────────────────

const QUALITY = ['google', 'siri', 'premium', 'enhanced', 'natural', 'neural'];

let webVoicesPromise: Promise<SpeechSynthesisVoice[]> | null = null;

function getWebVoices(): Promise<SpeechSynthesisVoice[]> {
  if (webVoicesPromise) return webVoicesPromise;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    webVoicesPromise = Promise.resolve([]);
    return webVoicesPromise;
  }
  webVoicesPromise = new Promise<SpeechSynthesisVoice[]>((resolve) => {
    const immediate = window.speechSynthesis.getVoices();
    if (immediate.length > 0) { resolve(immediate); return; }
    const onChanged = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', onChanged);
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.addEventListener('voiceschanged', onChanged);
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 3000);
  });
  return webVoicesPromise;
}

// Pre-load voices on module init
getWebVoices();

async function speakWeb(text: string, lang: 'it' | 'pl', rate: number, onEnd: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const voices = await getWebVoices();
  const utter = new window.SpeechSynthesisUtterance(text);
  utter.lang = lang === 'it' ? 'it-IT' : 'pl-PL';
  utter.rate = rate;
  utter.pitch = 1.0;
  const prefix = lang === 'it' ? 'it' : 'pl';
  const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  const best =
    candidates.find((v) => QUALITY.some((k) => v.name.toLowerCase().includes(k))) ??
    candidates[0];
  if (best) utter.voice = best;
  utter.onend = onEnd;
  utter.onerror = onEnd;
  setTimeout(() => window.speechSynthesis.speak(utter), 50);
}

// ─── Component ────────────────────────────────────────────────────────────────

interface AudioButtonProps {
  text: string;
  language?: 'it' | 'pl';
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  language = 'it',
  size = 'md',
  style,
}) => {
  const [speaking, setSpeaking] = useState(false);

  const dim = size === 'sm' ? 32 : size === 'lg' ? 56 : 40;
  const fontSize = size === 'sm' ? 14 : size === 'lg' ? 22 : 18;

  const handleClick = async () => {
    if (speaking) return;
    setSpeaking(true);
    const rate = language === 'it' ? 0.9 : 1.0;
    try {
      await speakWeb(text, language, rate, () => setSpeaking(false));
    } catch {
      setSpeaking(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: dim, height: dim, borderRadius: dim / 2,
        backgroundColor: speaking ? colors.terracottaDark : colors.terracottaLight,
        border: 'none', cursor: 'pointer',
        flexShrink: 0,
        fontSize,
        transition: 'transform 0.15s, background-color 0.15s',
        transform: speaking ? 'scale(0.92)' : 'scale(1)',
        ...style,
      }}
      title="Wymów"
    >
      🔊
    </button>
  );
};
