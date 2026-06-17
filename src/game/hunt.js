// hunt.js — 589 HUNT (v2). The board fills with numbers; tap 5 → 8 → 9 in order
// to CLOSE A BLOCK. It's a fair visual-search game, not luck: every digit is on
// screen, the target you need is shown big, and there's always at least one to
// find. Beat the clock — closing blocks buys time, mistakes cost it. Combos
// multiply your score; levels grow the board and thin out the targets.
// Game over posts your score to the GLOBAL leaderboard (only if it's a new best).
import { createCartridge } from "./cartridge.js";
import { pick, makePicker } from "../util.js";
import * as lb from "./leaderboard.js";
import { levelUp } from "./celebrate.js";

let cart = null;
const SEQ = ["5", "8", "9"];
const HI_KEY = "coded_hunt_hi";

// BG's level-up congratulations — different each time (anti-repeat), {n} = level
const repick = makePicker({});
const CONGRATS = [
  "level {n}. you closed enough blocks to make me look up from my drawing. respect.",
  "that's level {n}. the ledger noticed — and it doesn't notice much.",
  "level {n}. ding ding ding. somewhere a chart turned green out of sheer respect.",
  "look at you. level {n}. nine years i waited for someone with this kind of pattern-vision.",
  "level {n}. bigger board, shyer fives. you found them anyway. clean.",
  "block after block after block. level {n}. the escrow's getting nervous.",
  "level {n} unlocked. i'd hand you a prize but the prize was always the number. still — nice.",
  "five. eight. nine. again. level {n}. the rhythm chose you.",
  "level {n}. you keep this up and they'll write a riddle about YOU.",
  "certified pattern-seer. level {n}. apophenia, but the good kind.",
  "level {n}. faster than i can deflect. that's the highest compliment a bear can give.",
  "level {n}. the prophecy missed by three orders of magnitude. your aim's better than mine.",
  "tick… tick… level {n}. the number's proud, and the number is never proud.",
  "level {n}. you're decoding reality faster than it can reshuffle. keep going."
];
function congrats(level) { return repick(CONGRATS, "lvl").replace("{n}", level); }

function loadHi() { try { return +(localStorage.getItem(HI_KEY) || 0) || 0; } catch (e) { return 0; } }
function saveHi(v) { try { localStorage.setItem(HI_KEY, String(v)); } catch (e) {} }
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

export function openHunt({ speak, voice }) {
  if (!cart) cart = createCartridge("589 HUNT");
  cart.setTitle("589 HUNT"); cart.setHud("HI " + loadHi());
  cart.body.innerHTML = "";
  const root = document.createElement("div"); root.className = "hunt";
  cart.body.appendChild(root);

  let active = null;
  cart.onClose(() => { if (active) { active.stop(); active = null; } });

  async function renderBoard(el) {
    if (!el) return;
    const res = await lb.fetchTop("hunt", 25);
    if (!el.isConnected) return;
    if (!res) { el.innerHTML = "<div class='hb-empty'>leaderboard offline — your local best still counts.</div>"; return; }
    if (!res.configured) { el.innerHTML = "<div class='hb-empty'>global board switches on soon. play anyway — scores are saved.</div>"; return; }
    const scores = res.scores || [];
    if (!scores.length) { el.innerHTML = "<div class='hb-empty'>empty. the first name on this board could be yours.</div>"; return; }
    const me = lb.myId();
    el.innerHTML = scores.map((r, i) =>
      "<div class='hb-row" + (r.id === me ? " me" : "") + "'><span class='hb-rank'>" + (i + 1) + "</span>" +
      "<span class='hb-name'>" + esc(r.name) + "</span><span class='hb-score'>" + r.score.toLocaleString() + "</span></div>"
    ).join("");
  }

  function showStart() {
    if (active) { active.stop(); active = null; }
    cart.setHud("HI " + loadHi());
    root.innerHTML =
      "<div class='hunt-screen'>" +
        "<h2 class='hunt-h'>589 HUNT</h2>" +
        "<p class='hunt-sub'>the board fills with numbers. tap <b>5</b> → <b>8</b> → <b>9</b>, in that order, to close a block. beat the clock — closing blocks buys time, misses cost it. keep a combo for big multipliers.</p>" +
        "<button class='hunt-play'>▶ PLAY</button>" +
        "<div class='hunt-board-wrap'><div class='hunt-board-title'>🏆 GLOBAL HIGH SCORES</div><div class='hunt-board'>loading…</div></div>" +
      "</div>";
    root.querySelector(".hunt-play").addEventListener("click", startGame);
    renderBoard(root.querySelector(".hunt-board"));
  }

  function startGame() {
    root.innerHTML = "";
    active = run(root, cart, speak, voice, (finalScore, maxCombo, level) => { active = null; showOver(finalScore, maxCombo, level); });
  }

  function showOver(finalScore, maxCombo, level) {
    const prevHi = loadHi();
    const isBest = finalScore > prevHi;
    if (isBest) saveHi(finalScore);
    cart.setHud("HI " + loadHi());

    root.innerHTML =
      "<div class='hunt-screen over'>" +
        "<h2 class='hunt-h " + (isBest ? "best" : "") + "'>" + (isBest ? "★ NEW BEST" : "GAME OVER") + "</h2>" +
        "<div class='hunt-final'>" + finalScore.toLocaleString() + "</div>" +
        "<div class='hunt-final-label'>" + (isBest ? "your best yet — reached level " + level : "best: " + Math.max(prevHi, finalScore).toLocaleString() + "  ·  level " + level) + "</div>" +
        (isBest && finalScore > 0
          ? "<div class='hunt-submit'><input class='hunt-name' maxlength='12' placeholder='YOUR INITIALS' value='" + esc(lb.getName()) + "' autocomplete='off'><button class='hunt-send'>POST SCORE</button></div><div class='hunt-note'></div>"
          : "") +
        "<div class='hunt-board-wrap'><div class='hunt-board-title'>🏆 GLOBAL HIGH SCORES</div><div class='hunt-board'>loading…</div></div>" +
        "<button class='hunt-play again'>▶ PLAY AGAIN</button>" +
      "</div>";
    root.querySelector(".hunt-play").addEventListener("click", startGame);
    const boardEl = root.querySelector(".hunt-board");
    renderBoard(boardEl);

    if (isBest && finalScore > 0) {
      const send = root.querySelector(".hunt-send"), nameI = root.querySelector(".hunt-name"), note = root.querySelector(".hunt-note");
      const post = async () => {
        const nm = (nameI.value || "").trim().toUpperCase() || "ANON";
        lb.setName(nm);
        send.disabled = true; send.textContent = "POSTING…";
        const r = await lb.submitScore("hunt", finalScore, nm);
        if (r && r.ok) { note.textContent = r.rank ? ("you're #" + r.rank + " in the world. tick… tick…") : "posted to the ledger."; send.textContent = "POSTED ✓"; renderBoard(boardEl); }
        else if (r && r.configured === false) { note.textContent = "global board isn't switched on yet — saved on this device."; send.textContent = "SAVED"; }
        else { note.textContent = "couldn't reach the board — saved on this device."; send.disabled = false; send.textContent = "POST SCORE"; }
      };
      send.addEventListener("click", post);
      nameI.addEventListener("keydown", (e) => { if (e.key === "Enter") post(); });
    }
  }

  showStart();
  cart.open();
}

// ---- the actual game ----
function run(root, cart, speak, voice, onOver) {
  let score = 0, level = 1, blocks = 0, step = 0, combo = 0, maxCombo = 0, celebratedTo = 1;
  let alive = true, paused = false, raf = null, last = 0;
  const TIME_CAP = 26000;
  let timeLeft = 22000;
  let digits = [], tiles = [];

  const minTargets = () => Math.max(1, 5 - Math.floor((level - 1) / 2));        // fewer to find as you climb
  const tileCount = () => Math.min(16 + (level - 1) * 3, 42);                    // bigger board as you climb
  const cols = () => Math.min(4 + Math.floor((level - 1) / 2), 6);
  const mult = () => Math.min(5, 1 + Math.floor(combo / 6));                     // combo multiplier, capped x5

  // ---- distractions, scaling with level (level 1 stays clean) ----
  const churnOn = () => level >= 2;                                             // digits change/move
  const churnGap = () => Math.max(820, 2600 - level * 230);                     // how often a churn fires
  const churnN = () => Math.min(2 + Math.floor(level / 2), 9);                  // how many tiles flip
  const noiseOn = () => level >= 2;                                             // random color flashes
  const noiseGap = () => Math.max(380, 1500 - level * 130);
  const noiseN = () => Math.min(1 + Math.floor(level / 2), 7);
  let lastChurn = 0, lastNoise = 0;

  const hud = document.createElement("div"); hud.className = "hunt-hud";
  hud.innerHTML =
    "<div class='hh-top'><div class='hh-level'>LEVEL <b class='hh-lvl'>1</b></div><div class='hh-scorebox'>SCORE <b class='hh-score'>0</b></div></div>" +
    "<div class='hh-mid'><div class='hh-target'>FIND <b class='hh-find'>5</b></div><div class='hh-seq'></div><div class='hh-combo'></div></div>" +
    "<div class='hh-timebar'><i></i></div>";
  const grid = document.createElement("div"); grid.className = "hunt-grid";
  const flash = document.createElement("div"); flash.className = "hunt-flash2";
  root.appendChild(hud); root.appendChild(grid); root.appendChild(flash);

  const findEl = hud.querySelector(".hh-find"), seqEl = hud.querySelector(".hh-seq");
  const lvlEl = hud.querySelector(".hh-lvl"), scoreEl = hud.querySelector(".hh-score"), comboEl = hud.querySelector(".hh-combo");
  const bar = hud.querySelector(".hh-timebar"), barFill = hud.querySelector(".hh-timebar i");

  function renderSeq() { seqEl.innerHTML = SEQ.map((d, i) => "<span class='" + (i < step ? "done" : i === step ? "now" : "todo") + "'>" + d + "</span>").join(""); }
  function renderHud() {
    findEl.textContent = SEQ[step];
    lvlEl.textContent = level;
    scoreEl.textContent = score.toLocaleString();
    comboEl.textContent = combo > 1 ? ("COMBO ×" + mult()) : "";
    comboEl.classList.toggle("on", combo > 1);
    renderSeq();
    cart.setHud("LVL " + level + " · " + score.toLocaleString());
  }
  function flashMsg(s, cls) { flash.className = "hunt-flash2"; flash.textContent = s; void flash.offsetWidth; flash.className = "hunt-flash2 show " + (cls || ""); }

  function setTile(i, val) { digits[i] = val; if (tiles[i]) tiles[i].textContent = String(val); }
  function ensureTargets() {
    const tv = +SEQ[step]; let have = 0;
    for (let i = 0; i < digits.length; i++) if (digits[i] === tv) have++;
    let need = minTargets() - have, guard = 0;
    while (need > 0 && guard++ < 300) { const i = (Math.random() * digits.length) | 0; if (digits[i] !== tv) { setTile(i, tv); need--; } }
  }
  function buildBoard() {
    grid.style.setProperty("--cols", cols());
    grid.classList.toggle("hot", level >= 4);
    grid.classList.toggle("hotter", level >= 7);
    const n = tileCount();
    digits = new Array(n); tiles = new Array(n); grid.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const t = document.createElement("button"); t.type = "button"; t.className = "htile";
      (function (idx) { t.addEventListener("click", () => tap(idx)); })(i);
      grid.appendChild(t); tiles[i] = t; setTile(i, (Math.random() * 10) | 0);
    }
    ensureTargets();
  }

  // a few tiles flip to new digits — the number you spotted can change/move
  function churn() {
    const n = churnN();
    for (let k = 0; k < n; k++) {
      const i = (Math.random() * digits.length) | 0;
      setTile(i, (Math.random() * 10) | 0);
      const t = tiles[i];
      if (t) { t.classList.remove("churn"); void t.offsetWidth; t.classList.add("churn"); setTimeout((function (el) { return function () { if (el) el.classList.remove("churn"); }; })(t), 380); }
    }
    ensureTargets();   // always keep the current target findable
  }

  // random tiles flash a random color to pull the eye (purely visual)
  function noise() {
    const n = noiseN();
    for (let k = 0; k < n; k++) {
      const i = (Math.random() * tiles.length) | 0;
      const t = tiles[i]; if (!t) continue;
      t.style.setProperty("--hue", (Math.random() * 360) | 0);
      t.classList.add("glow");
      setTimeout((function (el) { return function () { if (el) el.classList.remove("glow"); }; })(t), 620);
    }
  }

  function tap(i) {
    if (!alive) return;
    const tv = +SEQ[step];
    if (digits[i] === tv) {
      const t = tiles[i]; t.classList.remove("bad"); t.classList.add("good");
      setTimeout(() => t && t.classList.remove("good"), 220);
      combo++; if (combo > maxCombo) maxCombo = combo;
      score += 5 * level * mult();
      step++;
      setTile(i, (Math.random() * 10) | 0);            // refill so the board stays full
      if (step >= SEQ.length) {
        step = 0; blocks++;
        const gain = 120 * level * mult();
        score += gain;
        timeLeft = Math.min(TIME_CAP, timeLeft + 2200);
        flashMsg("BLOCK CLOSED  +" + gain.toLocaleString(), "good");
        if (blocks % 4 === 0 && level + 1 > celebratedTo) {
          level++; celebratedTo = level;        // strictly forward — never re-celebrate a level
          buildBoard();                         // grow the board behind the celebration
          paused = true; last = 0;              // freeze the clock during the big moment
          levelUp(root, { level, line: congrats(level), voice, onDone: () => { paused = false; last = 0; } });
        } else if (Math.random() < 0.4) {
          speak(pick(["clean. five-eight-nine.", "block closed. the ledger thanks you.", "that's the rhythm. again."]));
        }
      }
      ensureTargets();
      renderHud();
    } else {
      const t = tiles[i]; t.classList.add("bad"); setTimeout(() => t && t.classList.remove("bad"), 220);
      combo = 0; timeLeft = Math.max(0, timeLeft - 1500);
      flashMsg("−1.5s", "bad");
      renderHud();
    }
  }

  function loop(ts) {
    if (!alive) return;
    if (paused) { last = lastChurn = lastNoise = ts; raf = requestAnimationFrame(loop); return; }   // freeze clock + distraction timers during level-up
    if (!last) { last = ts; lastChurn = ts; lastNoise = ts; }
    const dt = Math.min(100, ts - last); last = ts;
    timeLeft -= dt;
    const frac = Math.max(0, Math.min(1, timeLeft / TIME_CAP));
    barFill.style.width = (frac * 100).toFixed(1) + "%";
    bar.classList.toggle("low", timeLeft < 6000);
    if (churnOn() && ts - lastChurn > churnGap()) { churn(); lastChurn = ts; }
    if (noiseOn() && ts - lastNoise > noiseGap()) { noise(); lastNoise = ts; }
    if (timeLeft <= 0) { end(); return; }
    raf = requestAnimationFrame(loop);
  }
  function end() { if (!alive) return; alive = false; if (raf) cancelAnimationFrame(raf); onOver(score, maxCombo, level); }

  buildBoard(); renderHud();
  speak(pick(["find the 5, then the 8, then the 9. beat the clock. go.", "the board's full. dig out 5-8-9, in order. tick… tick…"]));
  raf = requestAnimationFrame(loop);

  return { stop() { alive = false; if (raf) cancelAnimationFrame(raf); } };
}
