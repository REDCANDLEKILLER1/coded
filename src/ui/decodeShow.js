// decodeShow.js — the decode performance. He reacts, runs the silly calculator,
// sometimes fumbles the number or trips the rare anomaly, then detonates 589 and
// delivers the reasoning. Orchestrates brain + bubble + calculator + result.
import { els, toast } from "./dom.js";
import * as brain from "../brain/brain.js";
import * as bubble from "./bubble.js";
import * as avatar from "./avatar.js";
import * as result from "./result.js";
import { runCalc } from "./calculator.js";
import { pick } from "../util.js";

const DX_WRONG = ["wait. that says {N}. that's not right.", "hm. {N}? unacceptable. hold on.",
  "{N}?? no. the ledger doesn't make mistakes. i do. one sec.", "ugh — {N}. off by a couple. let me fix it."];
const DX_FIX = ["the escrow keeps a few in reserve for exactly this. grab two from liquidity…",
  "borrow two from the escrow — it'll never miss them…", "carry the two i left in the 589 lattice…",
  "add back the two the alignment constant was holding…"];
function fillN(s, n) { return s.replace(/\{N\}/g, n); }

// a tiny sequence runner: speak steps wait for the bubble; do/wait steps are timed
function run(steps, doneAll) {
  let idx = 0;
  (function next() {
    if (idx >= steps.length) { if (doneAll) doneAll(); return; }
    const s = steps[idx++];
    if (s.speak !== undefined) bubble.speak(s.speak, () => setTimeout(next, s.after || 0));
    else if (s.do) { s.do(); setTimeout(next, s.after || 0); }
    else setTimeout(next, s.after || 0);
  })();
}

export function runDecode(text, isImage, onComplete) {
  const prep = brain.decode(text);        // { R, lore, cert, read } (updates memory/mood)
  result.prepare(prep.R, prep.lore, prep.cert);
  avatar.setBusy(true);
  avatar.setExpression(brain.expression());
  const R = prep.R;
  const steps = [];

  if (isImage) {
    steps.push({ speak: pick(["scanned. now i read what's actually in it…", "captured. let me total what i'm seeing…"]), after: 220 });
  } else {
    steps.push({ speak: brain.patter("open"), after: 170 });
    steps.push({ speak: prep.read, after: 170 });
    steps.push({ speak: brain.patter("calc"), after: 120 });
    steps.push({ do: () => runCalc({ duration: 2200 }), after: 2350 });
  }
  steps.push({ speak: brain.patter("think"), after: 320 });

  if (R.num) {                                   // easter-egg exact value — no fumble
    steps.push({ do: () => { result.reveal(R.num, text, true); avatar.setBusy(false); }, after: 450 });
    steps.push({ speak: "the ledger doesn't round. " + R.num + ". that's the reading.", after: 120 });
  } else if (!isImage && brain.rollAnomaly()) {  // rare fourth-wall glitch
    steps.push({ do: () => { result.glitch(true); result.reveal(pick(["▓▓▓", "5∎9", "E̸R̸R"]), text, false); }, after: 360 });
    steps.push({ speak: pick(["…wait. that's— that's not a number. hold on.", "no. no no. that's not supposed to render. one second."]), after: 280 });
    steps.push({ do: () => result.reveal(pick(["404", "000", "666", "13", "588"]), text, false), after: 420 });
    steps.push({ speak: pick(["that has never happened. don't screenshot that. let me reset the lattice.", "off-script. i didn't draw that one. give me a breath."]), after: 320 });
    steps.push({ do: () => { result.glitch(false); result.reveal("589", text, false); avatar.setBusy(false); }, after: 360 });
    steps.push({ speak: pick(["…there. 589. we never speak of the rest.", "589. as it always was. forget the detour."]), after: 130 });
  } else if (!isImage && brain.rollFumble()) {   // the "oops, that's 587…" comedy
    const wrong = pick(["586", "587", "588", "590", "591", "592"]);
    steps.push({ do: () => result.reveal(wrong, text, false), after: 360 });
    steps.push({ speak: fillN(pick(DX_WRONG), wrong), after: 240 });
    steps.push({ speak: pick(DX_FIX), after: 220 });
    steps.push({ do: () => { result.reveal("589", text, false); avatar.setBusy(false); }, after: 320 });
    steps.push({ speak: brain.patter("reveal"), after: 130 });
  } else {
    steps.push({ do: () => { result.reveal("589", text, false); avatar.setBusy(false); }, after: 380 });
    steps.push({ speak: brain.patter("reveal"), after: 130 });
  }
  steps.push({ speak: R.plain });                 // the elaboration / the meat

  run(steps, () => { if (onComplete) onComplete(); });
}
