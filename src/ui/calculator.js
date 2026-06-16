// calculator.js — the gloriously over-engineered "ledger alignment" theater.
// Streaming hex, cascading nonsense subroutines, a secondary sub-process bar,
// random RECALIBRATING glitches, phase titles. All bounded by `duration` so it
// never hangs. Pulls its absurd stage names from the dialogue bank.
import { els } from "./dom.js";
import { DIALOGUE } from "../data/dialogue.js";
import { pick, randDigits } from "../util.js";

const PHASES = [
  "RUNNING LEDGER ALIGNMENT", "RETICULATING 589 LATTICE", "CONSULTING THE ESCROW",
  "FOLDING 1·2·3 → 3·2·1", "NORMALIZING APOPHENIA", "LOCKING TO GENESIS #32570"
];

let built = false, sub = null, grid = null;
function build() {
  if (built) return; built = true;
  const calc = els.calc; if (!calc) return;
  // secondary sub-process bar
  sub = document.createElement("div");
  sub.className = "calc-sub"; sub.innerHTML = "<i></i>";
  calc.appendChild(sub);
  // flickering hex grid (purely decorative)
  grid = document.createElement("div");
  grid.className = "calc-grid";
  calc.appendChild(grid);
}

function hex(n) { let s = ""; for (let i = 0; i < n; i++) s += "0123456789ABCDEF"[(Math.random() * 16) | 0]; return s; }

export function runCalc({ duration = 2600, onDone } = {}) {
  build();
  const { calc, calcTitle, calcReadout, calcRows, calcBarFill } = els;
  if (!calc) { if (onDone) onDone(); return { stop() {} }; }
  calc.classList.add("show"); calc.setAttribute("aria-hidden", "false");
  calcRows.innerHTML = ""; calcBarFill.style.width = "0%";
  if (sub) sub.querySelector("i").style.width = "0%";
  let title = 0; calcTitle.textContent = PHASES[0];

  const stages = DIALOGUE.calc.stages.slice().sort(() => Math.random() - 0.5);
  let si = 0;
  const start = Date.now();

  // fast flickering main readout + decorative hex grid
  const readT = setInterval(() => {
    calcReadout.textContent = "" + (((Math.random() * 900) + 100) | 0) + "  0x" + hex(6);
    if (grid) grid.textContent = hex(8) + " " + hex(8) + " " + hex(8) + " " + hex(6);
  }, 55);

  // phase title cycling
  const titleT = setInterval(() => { title = (title + 1) % PHASES.length; calcTitle.textContent = PHASES[title]; }, 620);

  // cascading subroutine rows
  const rowT = setInterval(() => {
    const label = stages[si % stages.length]; si++;
    const row = document.createElement("div");
    const glitch = Math.random() < 0.14;
    row.innerHTML = "› " + label + " <span class='dots'>…</span>";
    calcRows.appendChild(row);
    while (calcRows.childNodes.length > 7) calcRows.removeChild(calcRows.firstChild);
    // resolve the row shortly after it appears
    setTimeout(() => {
      const tag = row.querySelector(".dots");
      if (!tag) return;
      if (glitch) {
        tag.outerHTML = "<span class='warn'>RECALIBRATING</span>";
        setTimeout(() => { const w = row.querySelector(".warn"); if (w) w.outerHTML = "<span class='ok'>ok</span>"; }, 260);
      } else {
        tag.outerHTML = "<span class='ok'>ok</span>";
      }
    }, 200 + Math.random() * 220);
    // sub-bar pulses per row
    if (sub) { const i = sub.querySelector("i"); i.style.width = (20 + Math.random() * 80 | 0) + "%"; }
  }, 300);

  // main progress + completion
  const barT = setInterval(() => {
    const p = Math.min(100, ((Date.now() - start) / duration) * 100);
    calcBarFill.style.width = p.toFixed(0) + "%";
    if (p >= 100) finish();
  }, 60);

  let done = false;
  function finish() {
    if (done) return; done = true;
    clearInterval(readT); clearInterval(titleT); clearInterval(rowT); clearInterval(barT);
    calcBarFill.style.width = "100%";
    if (sub) sub.querySelector("i").style.width = "100%";
    calcTitle.textContent = "✓ ALIGNMENT LOCKED"; calcReadout.textContent = "✓ 589";
    setTimeout(() => { calc.classList.remove("show"); calc.setAttribute("aria-hidden", "true"); }, 520);
    if (onDone) onDone();
  }
  return { stop() { clearInterval(readT); clearInterval(titleT); clearInterval(rowT); clearInterval(barT); } };
}
