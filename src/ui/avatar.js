// avatar.js — BG's face. Two layers:
//   • a talking-loop video (plays while he speaks, freezes when done) — the
//     existing behavior, kept as a universal fallback.
//   • a mood EXPRESSION still (assets/bg-<key>.png) shown at rest. When the
//     6-expression art lands it lights up automatically; until then it stays
//     hidden and the video/CSS face carries the show. Nothing breaks either way.
import { els } from "./dom.js";

const VIDEO_URL = "https://ipfs.filebase.io/ipfs/QmYATWoGweyqbkJPXkdqHbDMb5wWic3pbFrD3E2X2Jnqbz";
const EXPRESSIONS = ["calm", "talking", "thinking", "sly", "spooked", "proud"];

let video = null, exprImg = null, exprOk = false, curExpr = "calm", busy = false;

export function mount() {
  const host = els.bgAvatar; if (!host) return;
  // expression still (under the video, over the CSS fallback)
  exprImg = document.createElement("img");
  exprImg.className = "bg-expr"; exprImg.alt = ""; exprImg.style.display = "none";
  exprImg.onload = () => { exprOk = true; if (!busy) exprImg.style.display = "block"; };
  exprImg.onerror = () => { exprOk = false; exprImg.style.display = "none"; };
  host.appendChild(exprImg);
  setExpression("calm");

  // talking-loop video on top
  const v = document.createElement("video");
  v.muted = true; v.loop = true; v.playsInline = true;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("loop", ""); v.setAttribute("preload", "auto");
  v.onerror = () => { if (v.parentNode) v.parentNode.removeChild(v); video = null; };
  v.addEventListener("loadeddata", () => {
    if (v._primed) return; v._primed = true;
    const p = v.play && v.play();
    if (p && p.then) p.then(() => setTimeout(() => { try { v.pause(); } catch (e) {} }, 70)).catch(() => {});
  });
  v.src = VIDEO_URL;
  host.appendChild(video = v);
  try { v.load(); } catch (e) {}
}

// play a frame on the activate gesture so iOS lets it animate later
export function prime() {
  if (!video) return;
  const p = video.play && video.play();
  if (p && p.then) p.then(() => setTimeout(() => { try { video.pause(); } catch (e) {} }, 90)).catch(() => {});
}

export function setExpression(key) {
  if (EXPRESSIONS.indexOf(key) < 0) key = "calm";
  curExpr = key;
  if (exprImg) exprImg.src = "assets/bg-" + key + ".png";
}

// while talking: animate (video plays, or flip the still to the talking face)
export function setTalking(on) {
  const dot = els.bgStatus;
  if (els.bgAvatar) els.bgAvatar.classList.toggle("talking", on);
  if (dot) dot.classList.toggle("live", on);
  if (video) {
    if (on) { const p = video.play && video.play(); if (p && p.catch) p.catch(() => {}); }
    else if (!busy) { try { video.pause(); } catch (e) {} }
  }
  if (exprOk && exprImg) {
    if (on) exprImg.src = "assets/bg-talking.png";
    else exprImg.src = "assets/bg-" + curExpr + ".png";
  }
}

// keep him animated across a whole decode ("thinking")
export function setBusy(on) { busy = on; if (on) setTalking(true); else setTalking(false); }
