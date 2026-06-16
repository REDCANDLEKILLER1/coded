// voice.js — BG's mouth. speechSynthesis, tuned flat and low so it reads like a
// numbers station. Numbers are spoken digit-by-digit ("five. eight. nine.").
const synth = (typeof window !== "undefined" && window.speechSynthesis) || null;
let enabled = false;

export const supported = !!synth;
export function setEnabled(on) { enabled = !!on; if (!enabled) cancel(); }
export function isEnabled() { return enabled; }
export function cancel() { try { if (synth) synth.cancel(); } catch (e) {} }

export function say(text) {
  if (!enabled || !synth) return;
  cancel();
  let clean = String(text)
    .replace(/[…]/g, " ").replace(/<[^>]*>/g, " ")
    .replace(/\b(\d)(\d)(\d)\b/g, "$1. $2. $3")
    .replace(/\b(\d)(\d)\b/g, "$1. $2.");
  if (clean.length > 200) clean = clean.slice(0, 200);
  try {
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = 0.92; u.pitch = 0.6; u.volume = 0.9;
    synth.speak(u);
  } catch (e) {}
}
