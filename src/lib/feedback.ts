// Lightweight sound + haptic feedback using Web Audio API + Vibration API.
// No assets, no network — synthesized in the browser.

import { getSettings } from "@/context/SettingsContext";

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  const c = ctx!;
  if (c.state === "suspended") c.resume().catch(() => {});
  return c;
}

export function vibrate(pattern: number | number[]) {
  if (!getSettings().haptic) return;
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {}
  }
}

/** Soft "whoosh" — candle ignite */
export function playCandleLight() {
  if (!getSettings().sound) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;

  // Noise burst for whoosh
  const bufferSize = ac.sampleRate * 0.6;
  const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = ac.createBufferSource();
  noise.buffer = buffer;
  const noiseFilter = ac.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.value = 900;
  noiseFilter.Q.value = 0.8;
  const noiseGain = ac.createGain();
  noiseGain.gain.setValueAtTime(0.0001, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.35, now + 0.05);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  noise.connect(noiseFilter).connect(noiseGain).connect(ac.destination);
  noise.start(now);
  noise.stop(now + 0.6);

  // Warm sine glow tone
  const osc = ac.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(440, now + 0.4);
  const oscGain = ac.createGain();
  oscGain.gain.setValueAtTime(0.0001, now);
  oscGain.gain.exponentialRampToValueAtTime(0.12, now + 0.1);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
  osc.connect(oscGain).connect(ac.destination);
  osc.start(now);
  osc.stop(now + 0.75);
}

/** Crisp "pop" — answer tap */
export function playTap() {
  if (!getSettings().sound) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;

  const osc = ac.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(880, now);
  osc.frequency.exponentialRampToValueAtTime(1320, now + 0.08);
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  osc.connect(gain).connect(ac.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

/** Firework "blast" — boom + sparkle */
export function playBlast() {
  if (!getSettings().sound) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;

  // Low-frequency boom
  const boom = ac.createOscillator();
  boom.type = "sine";
  boom.frequency.setValueAtTime(180, now);
  boom.frequency.exponentialRampToValueAtTime(40, now + 0.5);
  const boomGain = ac.createGain();
  boomGain.gain.setValueAtTime(0.0001, now);
  boomGain.gain.exponentialRampToValueAtTime(0.6, now + 0.02);
  boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
  boom.connect(boomGain).connect(ac.destination);
  boom.start(now);
  boom.stop(now + 0.65);

  // White-noise crackle
  const bufferSize = ac.sampleRate * 1.2;
  const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
  }
  const noise = ac.createBufferSource();
  noise.buffer = buffer;
  const hp = ac.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 2000;
  const noiseGain = ac.createGain();
  noiseGain.gain.setValueAtTime(0.0001, now + 0.05);
  noiseGain.gain.exponentialRampToValueAtTime(0.4, now + 0.1);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
  noise.connect(hp).connect(noiseGain).connect(ac.destination);
  noise.start(now + 0.05);
  noise.stop(now + 1.2);

  // Sparkle chimes
  [1320, 1760, 2200].forEach((f, i) => {
    const o = ac.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(f, now + 0.1 + i * 0.06);
    const g = ac.createGain();
    const t = now + 0.1 + i * 0.06;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + 0.45);
  });
}
