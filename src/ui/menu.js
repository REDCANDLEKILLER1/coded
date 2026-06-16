// menu.js — the hamburger (≡): one place for the tutorial, settings (sound,
// voice, mic), the games hub (Part 2), the legend, and about. Built in JS so the
// markup stays clean. BG narrates the tutorial himself — onboarding that's lore.
import { els } from "./dom.js";

function rowToggle(label, getState, onToggle) {
  const b = document.createElement("button");
  b.className = "menu-row toggle";
  const render = () => { b.innerHTML = "<span>" + label + "</span><span class='sw " + (getState() ? "on" : "") + "'>" + (getState() ? "ON" : "OFF") + "</span>"; };
  render();
  b.addEventListener("click", () => { onToggle(); render(); });
  return b;
}
function rowAction(label, onClick, hint) {
  const b = document.createElement("button");
  b.className = "menu-row";
  b.innerHTML = "<span>" + label + "</span>" + (hint ? "<span class='menu-hint'>" + hint + "</span>" : "");
  b.addEventListener("click", onClick);
  return b;
}

export function initMenu(actions) {
  const btn = document.createElement("button");
  btn.className = "menu-btn"; btn.setAttribute("aria-label", "Menu"); btn.textContent = "≡";
  document.body.appendChild(btn);

  const panel = document.createElement("div");
  panel.className = "menu-panel"; panel.setAttribute("aria-hidden", "true");
  const title = document.createElement("div"); title.className = "menu-title"; title.textContent = "CODED";
  panel.appendChild(title);

  panel.appendChild(rowAction("◇ Tutorial", () => { close(); actions.tutorial(); }, "how this works"));
  panel.appendChild(rowAction("▶ The Legend", () => { close(); actions.legend(); }, "adventure"));
  panel.appendChild(rowAction("🎮 Games", () => { close(); actions.games(); }, "play"));
  panel.appendChild(rowToggle("🔊 Sound", actions.isAudio, actions.toggleAudio));
  panel.appendChild(rowToggle("🗣 Voice", actions.isVoice, actions.toggleVoice));
  if (actions.earsSupported) panel.appendChild(rowToggle("🎤 Microphone", actions.isEars, actions.toggleEars));
  panel.appendChild(rowAction("ⓘ About 589", () => { close(); actions.about(); }));
  document.body.appendChild(panel);

  const veil = document.createElement("div"); veil.className = "menu-veil"; document.body.appendChild(veil);

  function open() { panel.classList.add("show"); veil.classList.add("show"); panel.setAttribute("aria-hidden", "false"); }
  function close() { panel.classList.remove("show"); veil.classList.remove("show"); panel.setAttribute("aria-hidden", "true"); }
  btn.addEventListener("click", () => panel.classList.contains("show") ? close() : open());
  veil.addEventListener("click", close);
}

// ---- the BG-narrated walkthrough ----
export function startTutorial(speak) {
  const steps = [
    { el: els.input,     line: "this is the terminal. type anything up here — a name, a snack, your ex's initials. i'll find the number." },
    { el: els.decodeBtn, line: "then you hit decode, and i go to work. spoiler: it lands on 589. it always lands on 589." },
    { el: els.bgHeadWin, line: "tap my head any time to ask me things — who's schwartz, why 589, was the lawsuit real. or say 'adventure.'" },
    { el: els.audioBtn,  line: "flip this and i get a voice. shortwave warms up, and i read the number out loud. spooky. you'll like it." },
    { el: els.lenses,    line: "and these are the lenses — five different ciphers. they all still say 589. that's the whole religion. go on, then." }
  ];
  const veil = document.createElement("div"); veil.className = "coach-veil"; document.body.appendChild(veil);
  let i = 0, prev = null, timer = null;
  function clearMark() { if (prev) prev.classList.remove("coach-target"); prev = null; }
  function end() { clearTimeout(timer); clearMark(); if (veil.parentNode) veil.parentNode.removeChild(veil); }
  function step() {
    clearMark();
    if (i >= steps.length) { end(); speak("that's the tour. now feed me something. tick… tick…"); return; }
    const s = steps[i++];
    if (s.el) { s.el.classList.add("coach-target"); prev = s.el; }
    speak(s.line);
    timer = setTimeout(step, Math.max(4200, s.line.length * 55));
  }
  veil.addEventListener("click", () => { clearTimeout(timer); step(); });
  step();
}
