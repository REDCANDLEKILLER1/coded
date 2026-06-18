// menu.js — the hamburger (≡): one place for the tutorial, install, settings
// (sound, voice, mic), the games hub (Part 2), the legend, and about. Built in JS
// so the markup stays clean. BG narrates the tutorial himself — onboarding as lore.
import { els } from "./dom.js";
import { canInstall, promptInstall, isInstalled, onInstallAvailabilityChange, iosInstallAvailable } from "../pwa.js";

// iOS share glyph (square with an up-arrow) so the instructions match what the
// user actually sees in Safari's toolbar.
const SHARE_SVG = "<svg width='15' height='17' viewBox='0 0 16 18' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'><path d='M8 11V2'/><path d='M5 5l3-3 3 3'/><path d='M3 8H2v8h12V8h-1'/></svg>";

function showIOSInstall() {
  const v = document.createElement("div");
  v.className = "ios-install-veil";
  v.innerHTML =
    "<div class='ios-install-card' role='dialog' aria-label='Add to Home Screen'>" +
      "<div class='ios-install-title'>Add CODED to your Home Screen</div>" +
      "<ol class='ios-install-steps'>" +
        "<li>Tap the <b>Share</b> button <span class='ios-share-ico'>" + SHARE_SVG + "</span> in Safari's toolbar.</li>" +
        "<li>Scroll down and tap <b>“Add to Home Screen”</b>.</li>" +
        "<li>Tap <b>Add</b> — it installs like a real app.</li>" +
      "</ol>" +
      "<div class='ios-install-note'>This only works in <b>Safari</b> on iPhone/iPad. In another browser, open this page in Safari first.</div>" +
      "<button class='ios-install-ok'>Got it</button>" +
    "</div>";
  document.body.appendChild(v);
  const done = () => v.remove();
  v.addEventListener("click", (e) => { if (e.target === v) done(); });
  v.querySelector(".ios-install-ok").addEventListener("click", done);
}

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
  panel.appendChild(rowAction("🎮 Games", () => { close(); actions.games(); }, "play"));
  panel.appendChild(rowAction("▶ The Legend", () => { close(); actions.legend(); }, "adventure"));

  // install row — shown when the browser offers a prompt (Android/desktop) OR on
  // iOS, where install is manual and we show step-by-step instructions instead.
  const installRow = rowAction("⬇ Install App", async () => {
    close();
    if (canInstall()) { await promptInstall(); refreshInstall(); }
    else if (iosInstallAvailable()) { showIOSInstall(); }
  }, "to your home screen");
  panel.appendChild(installRow);
  function refreshInstall() { installRow.style.display = (!isInstalled() && (canInstall() || iosInstallAvailable())) ? "" : "none"; }
  refreshInstall();
  onInstallAvailabilityChange(refreshInstall);

  panel.appendChild(rowToggle("🔊 Sound", actions.isAudio, actions.toggleAudio));
  panel.appendChild(rowToggle("🗣 Voice", actions.isVoice, actions.toggleVoice));
  if (actions.earsSupported) panel.appendChild(rowToggle("🎤 Microphone", actions.isEars, actions.toggleEars));
  panel.appendChild(rowAction("ⓘ About 589", () => { close(); actions.about(); }));
  document.body.appendChild(panel);

  const veil = document.createElement("div"); veil.className = "menu-veil"; document.body.appendChild(veil);

  function open() { refreshInstall(); panel.classList.add("show"); veil.classList.add("show"); panel.setAttribute("aria-hidden", "false"); }
  function close() { panel.classList.remove("show"); veil.classList.remove("show"); panel.setAttribute("aria-hidden", "true"); }
  btn.addEventListener("click", () => panel.classList.contains("show") ? close() : open());
  veil.addEventListener("click", close);
}

// ---- the BG-narrated spotlight walkthrough ----
// Highlights every key surface, with a tooltip card + Next/Skip, and makes a
// point of revealing that there are GAMES in here. `speak` lets BG narrate too.
export function startTutorial(speak) {
  const steps = [
    { get: () => els.input,     line: "this is the terminal. type anything here — a name, a snack, your ex's initials. i'll find the number." },
    { get: () => els.decodeBtn, line: "hit decode and i go to work. it lands on 589. it always lands on 589." },
    { get: () => document.querySelector(".controls"), line: "decode a photo, roll something random, or pull today's reading — everyone gets the same one each day." },
    { get: () => els.gamesBtn,  line: "and yes — there are GAMES hidden in the ledger. tap here to play 589 Hunt. more are loading in.", hot: true },
    { get: () => els.lenses,    line: "these are the lenses — five different ciphers. every one of them still says 589. that's the whole religion." },
    { get: () => els.audioBtn,  line: "flip this and i get a voice — shortwave warms up and i read the number out loud." },
    { get: () => els.bgHeadWin, line: "tap my head any time to just talk to me. ask me anything — the people, the lawsuit, the lore. i go deep." },
    { get: () => document.querySelector(".menu-btn"), line: "and the ≡ up here opens everything: this tutorial, the games, the legend, and settings. that's the tour." }
  ];

  const veil = document.createElement("div"); veil.className = "coach-veil"; document.body.appendChild(veil);
  const card = document.createElement("div"); card.className = "coach-card";
  card.innerHTML = "<div class='coach-text'></div><div class='coach-row'><span class='coach-count'></span><span class='coach-btns'><button class='coach-skip' type='button'>Skip</button><button class='coach-next' type='button'>Next ▸</button></span></div>";
  document.body.appendChild(card);
  const textEl = card.querySelector(".coach-text");
  const countEl = card.querySelector(".coach-count");
  const nextBtn = card.querySelector(".coach-next");
  const skipBtn = card.querySelector(".coach-skip");

  let i = 0, prev = null;
  function clearMark() { if (prev) prev.classList.remove("coach-target", "coach-hot", "coach-lift"); prev = null; }
  function end() {
    clearMark();
    card.remove(); veil.remove();
    speak("that's the tour. now feed me something. tick… tick…");
  }
  function place(el) {
    // position the card near the target, clamped to the viewport
    const m = 10, cw = Math.min(340, window.innerWidth - 2 * m);
    card.style.width = cw + "px";
    const r = el.getBoundingClientRect();
    const ch = card.offsetHeight || 130;
    let top = r.bottom + 12;
    if (top + ch > window.innerHeight - m) top = r.top - ch - 12;     // flip above
    if (top < m) top = Math.min(window.innerHeight - ch - m, Math.max(m, (window.innerHeight - ch) / 2));
    let left = r.left + r.width / 2 - cw / 2;
    left = Math.max(m, Math.min(window.innerWidth - cw - m, left));
    card.style.top = Math.round(top) + "px";
    card.style.left = Math.round(left) + "px";
  }
  function step() {
    clearMark();
    if (i >= steps.length) { end(); return; }
    const s = steps[i];
    const el = s.get && s.get();
    countEl.textContent = (i + 1) + " / " + steps.length;
    nextBtn.textContent = (i === steps.length - 1) ? "Done ✓" : "Next ▸";
    textEl.textContent = s.line;
    if (el) {
      el.classList.add("coach-target"); if (s.hot) el.classList.add("coach-hot");
      const pos = getComputedStyle(el).position;
      if (pos !== "fixed" && pos !== "sticky") el.classList.add("coach-lift");
      prev = el;
      try { el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
      requestAnimationFrame(() => place(el));
    } else {
      card.style.top = Math.round((window.innerHeight - (card.offsetHeight || 130)) / 2) + "px";
      card.style.left = Math.round((window.innerWidth - card.offsetWidth) / 2) + "px";
    }
    speak(s.line);
    i++;
  }
  nextBtn.addEventListener("click", step);
  skipBtn.addEventListener("click", end);
  window.addEventListener("resize", () => { if (prev) place(prev); });
  step();
}
