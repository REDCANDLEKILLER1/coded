// brain.js — the orchestrator. The UI talks ONLY to this. It wires the faculties:
//   perception → memory → intent → (reasoner / knowledge) → mood → persona
// and owns the two top-level acts: decode() and chat().
import { ANOMALY_P, FUMBLE_P } from "../config.js";
import { LORE } from "../data/lore.js";
import { detect } from "./perception.js";
import { reason } from "./reasoner.js";
import { certificate, setLens, getLens, lensQuip, lensName, CIPHERS } from "./certificate.js";
import { memory } from "./memory.js";
import { mood } from "./mood.js";
import { classify, moodEvent } from "./intent.js";
import * as persona from "./persona.js";

let lastText = "", lastLore = null;

// ---- wallet-seed refusal (the wink at the wallet skill) ----
export function looksLikeSecret(t) {
  t = (t || "").trim();
  if (/^s(?:Ed)?[1-9A-HJ-NP-Za-km-z]{24,40}$/.test(t)) return true;   // XRPL-family seed
  if (/^(?:0x)?[0-9a-fA-F]{64}$/.test(t)) return true;                // 32-byte private key
  if (/\b(?:secret|seed|priv(?:ate)?[ _-]?key)\s*[:=]\s*\S{12,}/i.test(t)) return true;
  return false;
}
export function refusalLine() {
  mood.shift("seed");
  return [
    "put that away. — that's a seed. i don't read seeds, i don't store seeds, i don't even keep the keystrokes. the rule older than 589: the key never touches the transcript. paste a word, not a wallet.",
    "no. that's a secret key and i just unsaw it. nothing about it was logged, stored, or decoded — that's the one line this bear won't cross. give me a name, a phrase, a snack. never a seed."
  ][(Math.random() * 2) | 0];
}

// ---- DECODE: the performance's data side ----
export function decode(text) {
  const d = detect(text);
  const lore = LORE[(Math.random() * LORE.length) | 0];
  const R = reason(text);
  memory.onDecode(text, d);
  mood.shift("decode");
  lastText = text; lastLore = lore;
  return {
    R, lore, detect: d,
    cert: certificate(text, lore),
    read: persona.read(text)
  };
}
// re-render the certificate under the current lens (after a lens switch)
export function reRenderCert() {
  if (!lastText) return null;
  return certificate(lastText, lastLore || LORE[0]);
}

// ---- CHAT: a conversational turn ----
export function chat(text) {
  const d = detect(text);
  const intent = classify(text);
  const ev = moodEvent(intent);
  if (ev) mood.shift(ev);
  memory.onChat(text, d, intent);
  return persona.answer(text);
}

// ---- passthroughs the UI needs ----
export const idle = () => persona.idleLine();
export const greeting = () => persona.greeting();
export const patter = (k) => persona.patter(k);
export const expression = () => mood.expression();
export const inAdventure = () => persona.inAdventure();
export const rollAnomaly = () => Math.random() < ANOMALY_P;
export const rollFumble = () => Math.random() < FUMBLE_P;
export { setLens, getLens, lensQuip, lensName, CIPHERS, mood, memory };
