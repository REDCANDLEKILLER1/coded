// bubble.js — BG's speech bubble. Typewriter text (ported from the original),
// wired to the face (avatar.setTalking), the mouth (voice), and the shortwave
// bed (station). An afterSpeak hook lets the attention loop re-arm idle chatter.
import { els } from "./dom.js";
import * as avatar from "./avatar.js";
import * as voice from "../senses/voice.js";
import * as station from "../senses/station.js";

let typeTimer = null, hideTimer = null, idleTimer = null;
let speaking = false, afterSpeak = null;

export function isSpeaking() { return speaking; }
export function setAfterSpeak(fn) { afterSpeak = fn; }
export function cancelIdleArm() { clearTimeout(idleTimer); }

export function speak(text, done) {
  const pod = els.bgPod, bubble = els.bgBubble;
  if (!pod || !pod.classList.contains("show")) { if (typeof done === "function") done(); return; }
  clearTimeout(hideTimer); clearTimeout(typeTimer); typeTimer = null; clearTimeout(idleTimer);
  speaking = true;
  bubble.classList.add("show");
  bubble.textContent = "";
  avatar.setTalking(true);
  station.onSpeak(); voice.say(text);

  let i = 0; const n = text.length; let fired = false, sinceScroll = 0;
  (function typ() {
    if (i < n) {
      i = Math.min(n, i + 2);
      bubble.textContent = text.slice(0, i);
      sinceScroll += 2;
      if (sinceScroll >= 18) { bubble.scrollTop = bubble.scrollHeight; sinceScroll = 0; }
      typeTimer = setTimeout(typ, 16);
    } else {
      bubble.scrollTop = bubble.scrollHeight;
      avatar.setTalking(false);
      station.offSpeak();
      speaking = false;
      if (!fired && typeof done === "function") { fired = true; done(); }
      const readMs = Math.min(22000, Math.max(6000, n * 70));
      hideTimer = setTimeout(() => bubble.classList.remove("show"), readMs);
      if (afterSpeak) afterSpeak();
    }
  })();
}
