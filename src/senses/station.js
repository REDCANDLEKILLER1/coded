// station.js — the numbers-station atmosphere: a synthesized shortwave static bed
// that ducks up while BG speaks, plus a tuning-beep on the number reveal.
// No audio files — all generated with Web Audio.
const AC = (typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext)) || null;
let enabled = false, actx = null, bed = null, bedGain = null, noiseBuf = null, fadeTimer = null;

export const supported = !!AC;
export function isEnabled() { return enabled; }

function ensure() {
  if (!AC) return false;
  if (!actx) { try { actx = new AC(); } catch (e) { actx = null; return false; } }
  if (actx.state === "suspended") { try { actx.resume(); } catch (e) {} }
  return true;
}
function noise() {
  if (noiseBuf) return noiseBuf;
  const len = (actx.sampleRate * 2) | 0, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
  noiseBuf = buf; return buf;
}
function bedStart() {
  if (!enabled || !ensure() || bed) return;
  const src = actx.createBufferSource(); src.buffer = noise(); src.loop = true;
  const hp = actx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 320;
  const lp = actx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1500;
  bedGain = actx.createGain(); bedGain.gain.value = 0.0001;
  src.connect(hp); hp.connect(lp); lp.connect(bedGain); bedGain.connect(actx.destination);
  try { src.start(); } catch (e) {}
  bed = src;
  try { bedGain.gain.exponentialRampToValueAtTime(0.05, actx.currentTime + 0.4); } catch (e) {}
}
function bedFade() {
  if (!bed || !bedGain) return;
  const b = bed, g = bedGain;
  try { g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.5); } catch (e) {}
  setTimeout(() => { try { b.stop(); } catch (e) {} }, 650);
  bed = null; bedGain = null;
}

export function setEnabled(on) {
  enabled = !!on;
  if (enabled) { ensure(); beep("589"); bedStart(); scheduleFade(); }
  else bedFade();
}
export function onSpeak() { if (!enabled) return; bedStart(); }
export function offSpeak() { if (!enabled) return; scheduleFade(); }
function scheduleFade() { clearTimeout(fadeTimer); fadeTimer = setTimeout(bedFade, 900); }

export function beep(val) {
  if (!enabled || !ensure()) return;
  const t0 = actx.currentTime, freqs = (String(val) === "589") ? [660, 770, 880] : [520, 440];
  freqs.forEach((f, k) => {
    const o = actx.createOscillator(), g = actx.createGain(), ts = t0 + k * 0.16;
    o.type = "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, ts);
    try { g.gain.exponentialRampToValueAtTime(0.12, ts + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ts + 0.15); } catch (e) {}
    o.connect(g); g.connect(actx.destination);
    try { o.start(ts); o.stop(ts + 0.17); } catch (e) {}
  });
}
