// main.js — the conductor. Boots the world, then wires the brain to the body:
// decode performance, chat, the five senses, the menu, and the attention loop.
import { els, toast, reduceMotion } from "./ui/dom.js";
import { initMatrix, setTilt } from "./ui/matrix.js";
import { initSplash } from "./ui/splash.js";
import * as avatar from "./ui/avatar.js";
import * as bubble from "./ui/bubble.js";
import { runDecode } from "./ui/decodeShow.js";
import { initShare, pushPermalink, readHash } from "./ui/share.js";
import { initMenu, startTutorial } from "./ui/menu.js";
import { openHub } from "./game/hub.js";
import { openHunt } from "./game/hunt.js";
import { createAttention } from "./brain/attention.js";
import { initPWA } from "./pwa.js";
import * as brain from "./brain/brain.js";
import * as voice from "./senses/voice.js";
import * as station from "./senses/station.js";
import * as ears from "./senses/ears.js";
import * as tilt from "./senses/tilt.js";
import { initTouch } from "./senses/touch.js";
import { buzz } from "./senses/haptics.js";
import { SAMPLES } from "./data/samples.js";
import { pick } from "./util.js";

let running = false, greeted = false, audioOn = false;

// ---- BG says a line (expression follows mood) ----
function say(text, done) { avatar.setExpression(brain.expression()); bubble.speak(text, done); }
// ---- BG heckles from inside a game (his bubble is behind the cartridge, so toast + voice) ----
function gameSpeak(line) { toast(line); voice.say(line); }
// ---- open the games hub (shared by the on-screen 🎮 button and the menu) ----
function openGames() {
  try { localStorage.setItem("coded_games_seen", "1"); } catch (e) {}
  if (els.gamesBtn) els.gamesBtn.classList.remove("pulse");
  openHub({ speak: gameSpeak, launch: (id) => { if (id === "hunt") openHunt({ speak: gameSpeak, voice: (l) => voice.say(l) }); } });
}

// ---- attention (ambient chatter) ----
const attn = createAttention({
  speak: (line) => { if (!busy()) say(line); else attn.bump(); },
  isBusy: busy
});
function busy() {
  return running || bubble.isSpeaking() ||
    document.activeElement === els.input || document.activeElement === els.bgInput;
}
bubble.setAfterSpeak(() => attn.bump());

// ---- bring BG online (from the splash tap) ----
function activate() {
  document.body.classList.add("app-live");   // reveal the menu button (hidden under the splash)
  els.bgPod.classList.add("show"); els.bgPod.setAttribute("aria-hidden", "false");
  avatar.prime();
  if (!greeted) {
    greeted = true;
    setTimeout(() => {
      say(brain.greeting());
      let onboarded = false; try { onboarded = !!localStorage.getItem("coded_onboarded"); } catch (e) {}
      if (!onboarded) {
        try { localStorage.setItem("coded_onboarded", "1"); } catch (e) {}
        setTimeout(() => { if (!running) startTutorial((line) => say(line)); }, 2800);
      }
    }, 650);
  }
  attn.start();
  // gyro: parallax + shake-to-decode (request iOS permission on this user gesture)
  if (tilt.supported && !reduceMotion) {
    const go = () => tilt.start({ onTilt: setTilt, onShake: shakeDecode });
    if (tilt.needsPermission()) tilt.requestPermission().then((ok) => { if (ok) go(); });
    else go();
  }
}

// ---- the decode ----
function autoGrow() { const i = els.input; if (!i) return; i.style.height = "auto"; i.style.height = Math.min(160, i.scrollHeight) + "px"; }

function decode() {
  if (running) return;
  const text = els.input.value.trim();
  if (!text) { els.input.focus(); els.input.placeholder = "you have to put SOMETHING in. that's the whole app."; return; }
  if (brain.looksLikeSecret(text)) {
    els.input.value = ""; autoGrow();
    if (!els.bgPod.classList.contains("show")) activate();
    say(brain.refusalLine()); toast("seed refused — nothing was stored");
    return;
  }
  pushPermalink(text);
  running = true; els.decodeBtn.disabled = true; els.decodeBtn.textContent = "DECODING"; els.hint.style.display = "none";
  attn.bump();
  runDecode(text, false, () => { running = false; els.decodeBtn.disabled = false; els.decodeBtn.textContent = "DECODE"; });
}

function decodeImage(src, name) {
  if (running) return;
  running = true; els.decodeBtn.disabled = true; els.decodeBtn.textContent = "SCANNING"; els.hint.style.display = "none";
  els.result.classList.remove("show"); els.terminal.classList.remove("show"); els.terminal.innerHTML = "";
  els.previewImg.src = src; els.preview.classList.add("show");
  if (!reduceMotion) { els.scanner.classList.add("on"); els.preview.classList.add("scanning"); }
  const dur = reduceMotion ? 300 : 2600;
  setTimeout(() => {
    els.scanner.classList.remove("on"); els.preview.classList.remove("scanning");
    els.captureFlash.textContent = pick(["✓ CAPTURED", "✓ PATTERN LOCKED", "✓ 589 CONFIRMED", "✓ ENHANCE COMPLETE", "✓ DECRYPTED"]);
    els.captureFlash.classList.add("show");
    setTimeout(() => {
      els.captureFlash.classList.remove("show");
      runDecode("🖼 " + (name || "image") + " — scanned", true, () => { running = false; els.decodeBtn.disabled = false; els.decodeBtn.textContent = "DECODE"; });
    }, reduceMotion ? 250 : 760);
  }, dur);
}

function dayStr() { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function seedOf(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
function runDaily() {
  if (running) return;
  const p = SAMPLES[seedOf(dayStr()) % SAMPLES.length];
  els.input.value = p; autoGrow();
  if (!els.bgPod.classList.contains("show")) activate();
  say("today's reading. everyone who walks in today gets this exact one — that's how you know it isn't random. decoding “" + p + "”…",
    () => setTimeout(() => { if (!running) decode(); }, 220));
}
function shakeDecode() {
  if (running) return;
  buzz(20); els.input.value = pick(SAMPLES); autoGrow(); decode();
}

// ---- chat ----
function chat(text) {
  if (running || !text) return;
  const reply = brain.chat(text);
  say(reply);
}
function toggleAsk() {
  els.bgAsk.classList.toggle("show");
  if (els.bgAsk.classList.contains("show")) setTimeout(() => els.bgInput.focus(), 30);
}

// ---- audio / voice ----
function refreshAudioBtn() {
  if (!els.audioBtn) return;
  els.audioBtn.textContent = audioOn ? "🔊" : "🔇";
  els.audioBtn.setAttribute("aria-pressed", audioOn ? "true" : "false");
}
function setAudio(on) { audioOn = on; station.setEnabled(on); voice.setEnabled(on); refreshAudioBtn(); }

// ---- mic (ears) ----
const mic = ears.supported ? ears.createEars({
  onResult: (t) => { els.input.value = t; autoGrow(); say("heard you. “" + t + "”. decoding…", () => setTimeout(() => { if (!running) decode(); }, 200)); },
  onState: (s) => { if (els.micBtn) els.micBtn.classList.toggle("live", s === "listening"); if (s === "denied") toast("mic blocked — check site permissions"); }
}) : null;
function toggleMic() { if (!mic) return; if (mic.isListening()) mic.stop(); else mic.start(); }

// ---- wire everything ----
function wire() {
  els.decodeBtn.addEventListener("click", decode);
  els.input.addEventListener("input", autoGrow);
  els.input.addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key === "Enter") { e.preventDefault(); decode(); } });
  els.randomBtn.addEventListener("click", () => { els.input.value = pick(SAMPLES); autoGrow(); decode(); });
  els.dailyBtn.addEventListener("click", runDaily);
  if (els.gamesBtn) els.gamesBtn.addEventListener("click", openGames);
  els.imageBtn.addEventListener("click", () => els.imgInput.click());
  els.imgInput.addEventListener("change", () => {
    const f = els.imgInput.files && els.imgInput.files[0]; if (!f) return;
    const rd = new FileReader(); rd.onload = () => decodeImage(rd.result, f.name); rd.readAsDataURL(f); els.imgInput.value = "";
  });
  els.clearBtn.addEventListener("click", () => {
    els.input.value = ""; els.input.style.height = ""; els.result.classList.remove("show");
    els.preview.classList.remove("show", "scanning"); els.terminal.classList.remove("show"); els.input.focus();
  });
  els.againBtn.addEventListener("click", () => { if (els.input.value.trim()) decode(); });

  // lenses
  if (els.lenses) els.lenses.addEventListener("click", (e) => {
    const b = e.target.closest(".lens"); if (!b) return;
    const idx = +b.getAttribute("data-lens"); if (idx === brain.getLens()) return;
    brain.setLens(idx);
    els.lenses.querySelectorAll(".lens").forEach((x) => x.classList.toggle("active", +x.getAttribute("data-lens") === idx));
    const cert = brain.reRenderCert(); if (cert && els.proof.textContent) els.proof.textContent = cert;
    if (els.bgPod.classList.contains("show")) say(brain.lensQuip());
    toast("lens: " + brain.lensName() + " — still 589");
  });

  // audio + mic
  if (els.audioBtn) els.audioBtn.addEventListener("click", () => {
    setAudio(!audioOn);
    if (audioOn && els.bgPod.classList.contains("show")) say("audio online. shortwave's warm. the ledger transmits on five eight nine.");
    toast("numbers station: " + (audioOn ? "ON" : "OFF"));
  });
  if (els.micBtn) { if (!ears.supported) els.micBtn.style.display = "none"; else els.micBtn.addEventListener("click", toggleMic); }

  // chat
  els.bgHeadWin.addEventListener("click", toggleAsk);
  els.bgHeadWin.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleAsk(); } });
  els.bgSend.addEventListener("click", () => { const t = els.bgInput.value.trim(); if (!t) return; els.bgInput.value = ""; chat(t); });
  els.bgInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const t = els.bgInput.value.trim(); if (!t) return; els.bgInput.value = ""; chat(t); } });

  // touch: poke the bear
  initTouch(els.bgAvatar, () => { buzz(10); if (!busy()) say(pick(["ow. respectfully. 589.", "tap all you want. still 589.", "i felt that. the ledger logged it.", "easy. i'm load-bearing lore."])); });

  initShare();

  // menu + tutorial
  initMenu({
    isAudio: () => station.isEnabled(), toggleAudio: () => setAudio(!audioOn),
    isVoice: () => voice.isEnabled(), toggleVoice: () => voice.setEnabled(!voice.isEnabled()),
    earsSupported: ears.supported, isEars: () => !!(mic && mic.isListening()), toggleEars: toggleMic,
    tutorial: () => startTutorial((line) => say(line)),
    legend: () => { if (!els.bgAsk.classList.contains("show")) toggleAsk(); chat("adventure"); },
    games: openGames,
    about: () => say(brain.chat("what is 589?"))
  });

  // permalink autoload
  const pending = readHash();
  if (pending) { els.input.value = pending; autoGrow(); }
}

// ---- boot ----
initPWA();
avatar.mount();
initMatrix();
wire();
// nudge the 🎮 button until the player has opened the games at least once
try { if (!localStorage.getItem("coded_games_seen") && els.gamesBtn) els.gamesBtn.classList.add("pulse"); } catch (e) {}
initSplash(() => {
  activate();
  const pending = readHash();
  if (pending && !running) setTimeout(() => { if (els.input.value.trim() === pending) decode(); }, 700);
});
