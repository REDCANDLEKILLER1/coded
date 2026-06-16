// hunt.js — 589 HUNT. Digits fall through the rain; click 5 → 8 → 9 in order to
// "close a block." Speeds up as you go. BG heckles. Pure DOM, no art needed.
import { createCartridge } from "./cartridge.js";
import { pick } from "../util.js";

let cart = null;
const SEQ = ["5", "8", "9"];

export function openHunt({ speak }) {
  if (!cart) cart = createCartridge("589 HUNT");
  cart.setTitle("589 HUNT"); cart.setHud("");
  cart.body.innerHTML = "";

  const field = document.createElement("div"); field.className = "hunt-field";
  const seq = document.createElement("div"); seq.className = "hunt-seq";
  const flash = document.createElement("div"); flash.className = "hunt-flash";
  const start = document.createElement("div"); start.className = "hunt-start"; start.innerHTML = "<button>▶ START</button>";
  field.appendChild(seq); field.appendChild(flash); field.appendChild(start);
  cart.body.appendChild(field);

  let game = null;
  start.querySelector("button").addEventListener("click", () => { start.remove(); game = run(field, seq, flash, cart, speak); });
  cart.onClose(() => { if (game) game.stop(); });
  cart.open();
}

function run(field, seq, flash, cart, speak) {
  let step = 0, score = 0, blocks = 0, alive = true, rafId = null, lastSpawn = 0;
  const digits = [];

  function renderSeq() {
    seq.innerHTML = "<b>" + SEQ.map((d, i) => "<span class='" + (i < step ? "done" : i === step ? "next" : "todo") + "'>" + d + "</span>").join("") + "</b>";
  }
  function flashMsg(s) { flash.textContent = s; flash.classList.remove("show"); void flash.offsetWidth; flash.classList.add("show"); }
  renderSeq(); cart.setHud("SCORE 0");

  function spawn() {
    const val = (Math.random() < 0.5) ? SEQ[(Math.random() * 3) | 0] : String((Math.random() * 10) | 0);
    const el = document.createElement("div");
    el.className = "hunt-digit" + (val === SEQ[step] ? " target" : "");
    el.textContent = val;
    const w = field.clientWidth || 320;
    el.style.left = (10 + Math.random() * Math.max(20, w - 50)) + "px";
    const d = { el, y: 0, v: 1.4 + Math.random() * 1.2 + blocks * 0.12, val };
    el.addEventListener("click", () => hit(d));
    field.appendChild(el); digits.push(d);
  }
  function retarget() { digits.forEach((d) => d.el.classList.toggle("target", d.val === SEQ[step])); }
  function remove(d) { const i = digits.indexOf(d); if (i >= 0) digits.splice(i, 1); setTimeout(() => { if (d.el.parentNode) d.el.remove(); }, 200); }

  function hit(d) {
    if (!alive) return;
    if (d.val === SEQ[step]) {
      d.el.classList.add("hit"); remove(d); step++;
      if (step >= SEQ.length) {
        step = 0; blocks++; score += 100; flashMsg("BLOCK CLOSED · +100");
        if (Math.random() < 0.55) speak(pick(["block closed. 589. you're a natural.", "that's how the ledger does it. again.", "five-eight-nine. clean. keep going.", "another block. the escrow felt that."]));
      } else score += 10;
      cart.setHud("SCORE " + score + "   BLOCKS " + blocks); retarget(); renderSeq();
    } else {
      d.el.classList.add("bad"); score = Math.max(0, score - 5); cart.setHud("SCORE " + score + "   BLOCKS " + blocks);
      setTimeout(() => d.el.classList.remove("bad"), 140);
    }
  }

  function loop(t) {
    if (!alive) return;
    rafId = requestAnimationFrame(loop);
    if (t - lastSpawn > Math.max(420, 900 - blocks * 30)) { spawn(); lastSpawn = t; }
    const h = field.clientHeight || 480;
    for (let i = digits.length - 1; i >= 0; i--) {
      const d = digits[i]; d.y += d.v; d.el.style.transform = "translateY(" + d.y + "px)";
      if (d.y > h + 60) { if (d.el.parentNode) d.el.remove(); digits.splice(i, 1); }
    }
  }
  rafId = requestAnimationFrame(loop);
  speak(pick(["catch the rain. five, then eight, then nine. go.", "close blocks by clicking 5-8-9 in order. tick… tick…"]));

  return { stop() { alive = false; if (rafId) cancelAnimationFrame(rafId); digits.forEach((d) => { if (d.el.parentNode) d.el.remove(); }); digits.length = 0; } };
}
