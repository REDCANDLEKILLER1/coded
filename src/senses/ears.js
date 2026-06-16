// ears.js — BG can hear you. Web Speech SpeechRecognition (mic). Permission is
// per-origin and sticky; we check the Permissions API first and only prompt when
// needed. Best-effort: solid in Chrome/Edge/Safari, weak/absent in Firefox.
const SR = (typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition)) || null;

export const supported = !!SR;

export function createEars({ onResult, onState } = {}) {
  let rec = null, listening = false;
  const state = (s) => { if (onState) onState(s); };

  async function permission() {
    try {
      if (navigator.permissions && navigator.permissions.query) {
        const p = await navigator.permissions.query({ name: "microphone" });
        return p.state; // 'granted' | 'prompt' | 'denied'
      }
    } catch (e) {}
    return "prompt";
  }

  function start() {
    if (!SR || listening) return;
    rec = new SR();
    rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1; rec.continuous = false;
    rec.onstart = () => { listening = true; state("listening"); };
    rec.onerror = (e) => { listening = false; state(e && e.error === "not-allowed" ? "denied" : "error"); };
    rec.onend = () => { listening = false; state("idle"); };
    rec.onresult = (ev) => {
      const t = ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript;
      if (t && onResult) onResult(t.trim());
    };
    try { rec.start(); } catch (e) { listening = false; state("error"); }
  }
  function stop() { try { if (rec) rec.stop(); } catch (e) {} listening = false; }

  return { supported, permission, start, stop, isListening: () => listening };
}
