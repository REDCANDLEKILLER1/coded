// attention.js — the ambient mind. When nothing's happening, BG muses. The
// scheduler is context-aware (it won't talk over a decode, an answer, or while
// you're typing) and pulls context-tuned lines from the persona.
import { idle } from "./brain.js";

// createAttention({ speak, isBusy }) → controller
export function createAttention(opts) {
  let timer = null;
  const speak = opts.speak;
  const isBusy = opts.isBusy || (() => false);

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(fire, 9000 + Math.random() * 11000); // ~9–20s of quiet
  }
  function fire() {
    if (isBusy()) { schedule(); return; }
    speak(idle());        // speak() should re-arm via bump() when the line finishes
  }
  return {
    start() { schedule(); },
    stop()  { clearTimeout(timer); },
    bump()  { schedule(); }   // call after any speech ends to push idle back
  };
}
