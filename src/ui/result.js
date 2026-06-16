// result.js — the verdict surface: the big number, the interpretation, the
// certificate, and the share text. Reveal is split from prepare so BG can build
// up to the number before it drops.
import { els } from "./dom.js";
import { NUM_FONTS } from "../data/fonts.js";
import { hashStr, pick } from "../util.js";
import { beep } from "../senses/station.js";

let shareText = "";
export function getShareText() { return shareText; }

function setFont(text) {
  for (let i = 0; i < NUM_FONTS.length; i++) els.resultNumber.classList.remove(NUM_FONTS[i]);
  els.resultNumber.classList.add(NUM_FONTS[hashStr(text) % NUM_FONTS.length]);
}

// stage the result (text side); the number stays hidden until reveal()
export function prepare(R, lore, cert) {
  const conf = pick(["100%", "100%", "100%", "101%", "∞%", "99.9% (rounding in our favor)"]);
  els.resultNumberLabel.textContent = R.label;
  els.interpretation.innerHTML = R.html;
  els.confBadge.textContent = "CONFIDENCE: " + conf;
  els.proof.textContent = cert;
  els.result.classList.remove("show");
  els.resultNumber.classList.remove("long", "boom", "glitching");
  els.resultNumber.textContent = "";
  shareText =
    cert + "\n\n→  " + (R.num || "589") + "   (" + R.label + ")\n" +
    R.plain + "\nconfidence: " + conf +
    "  ·  peer-reviewed by the community\n" +
    "decoded with CODED — it always equals 589";
}

export function reveal(val, text, isLong) {
  els.result.classList.add("show");
  setFont(text);
  els.resultNumber.classList.toggle("long", !!isLong);
  els.resultNumber.textContent = val;
  els.resultNumber.classList.remove("boom"); void els.resultNumber.offsetWidth; els.resultNumber.classList.add("boom");
  beep(val);
}

export function glitch(on) {
  els.resultNumber.classList.toggle("glitching", !!on);
  if (els.console) els.console.classList.toggle("glitching", !!on);
}

export function showResultPanel() { els.result.classList.add("show"); }
