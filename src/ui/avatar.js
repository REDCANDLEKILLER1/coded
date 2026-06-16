// avatar.js — BG's face, now driven by the real 6-expression art set. The mood
// faculty picks which face shows; while he speaks, it flips to the talking face.
// If the art ever fails to load, the CSS fallback face shows through — nothing
// breaks.
import { els } from "./dom.js";

const EXPRESSIONS = ["calm", "talking", "thinking", "sly", "spooked", "proud"];
let exprImg = null, exprOk = false, curExpr = "calm", busy = false;

export function mount() {
  const host = els.bgAvatar; if (!host) return;
  exprImg = document.createElement("img");
  exprImg.className = "bg-expr"; exprImg.alt = ""; exprImg.style.display = "none";
  exprImg.onload = () => { exprOk = true; exprImg.style.display = "block"; };
  exprImg.onerror = () => { exprOk = false; exprImg.style.display = "none"; };
  host.appendChild(exprImg);
  // warm the cache so mood swaps don't flash
  EXPRESSIONS.forEach((k) => { const i = new Image(); i.src = "assets/avatar/" + k + ".png"; });
  setExpression("calm");
}

// kept for API compatibility (the video that needed priming is gone)
export function prime() {}

export function setExpression(key) {
  if (EXPRESSIONS.indexOf(key) < 0) key = "calm";
  curExpr = key;
  if (exprImg) exprImg.src = "assets/avatar/" + key + ".png";
}

export function setTalking(on) {
  if (els.bgAvatar) els.bgAvatar.classList.toggle("talking", on);
  if (els.bgStatus) els.bgStatus.classList.toggle("live", on);
  if (exprImg) exprImg.src = "assets/avatar/" + (on ? "talking" : curExpr) + ".png";
}

export function setBusy(on) { busy = on; setTalking(on); }
