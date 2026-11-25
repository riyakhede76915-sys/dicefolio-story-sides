// Dice sound + spoken number. Browser-only; every call is triggered by a user click,
// so autoplay rules are respected (the AudioContext is created on the first roll).
const WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six"];
let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx ??= new AC();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** Short clacks of filtered noise, timed to the bounces of the roll animation. */
export function playRollSound(durationSec = 2.1) {
  const ac = audio();
  if (!ac) return;
  const hits = [0.05, 0.42, 0.7, 0.92, 1.1, 1.25, 1.38, 1.5, 1.62, 1.75].filter((t) => t < durationSec);
  hits.forEach((t, i) => {
    const len = Math.floor(ac.sampleRate * 0.05);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / len, 4);
    const src = ac.createBufferSource();
    src.buffer = buf;
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1800 + Math.random() * 1400;
    bp.Q.value = 2.5;
    const g = ac.createGain();
    g.gain.value = 0.35 * Math.max(0.25, 1 - i / hits.length);
    src.connect(bp).connect(g).connect(ac.destination);
    src.start(ac.currentTime + t);
  });
}

export function speakNumber(face: number) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel(); // never overlap announcements
  const u = new SpeechSynthesisUtterance(WORDS[face] ?? String(face));
  u.lang = "en-US";
  u.rate = 0.95;
  synth.speak(u);
}

export function stopSpeech() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}
