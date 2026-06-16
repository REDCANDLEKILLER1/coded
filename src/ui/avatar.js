// avatar.js — BG's face. Two layers of the SAME masked-bear character:
//   • mood stills (assets/avatar/<mood>.png) shown at rest — his expression
//     follows mood.js (calm / thinking / sly / spooked / proud).
//   • a talking-loop VIDEO (assets/avatar/talking.mp4) that plays on top while
//     he speaks, so his mouth actually moves. Pauses + hides when he stops,
//     revealing the mood still underneath.
// If the video can't play, we fall back to the talking.png still. If the stills
// fail too, the CSS fallback face shows through. Nothing breaks.
import { els } from "./dom.js";

const EXPRESSIONS = ["calm", "talking", "thinking", "sly", "spooked", "proud"];
let exprImg = null, video = null, videoOk = false, curExpr = "calm", busy = false;

export function mount() {
  const host = els.bgAvatar; if (!host) return;

  const fallback = host.querySelector(".bg-avatar-fallback");
  exprImg = document.createElement("img");
  exprImg.className = "bg-expr"; exprImg.alt = ""; exprImg.style.display = "none";
  exprImg.onload = () => { exprImg.style.display = "block"; if (fallback) fallback.style.display = "none"; };
  exprImg.onerror = () => { exprImg.style.display = "none"; if (fallback) fallback.style.display = ""; };
  host.appendChild(exprImg);
  EXPRESSIONS.forEach((k) => { const i = new Image(); i.src = "assets/avatar/" + k + ".png"; });
  setExpression("calm");

  const v = document.createElement("video");
  v.className = "bg-video"; v.muted = true; v.loop = true; v.playsInline = true;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("loop", ""); v.setAttribute("preload", "auto");
  v.style.display = "none";
  v.onerror = () => { videoOk = false; if (v.parentNode) v.parentNode.removeChild(v); video = null; };
  v.addEventListener("loadeddata", () => {
    videoOk = true;
    if (v._primed) return; v._primed = true;
    const p = v.play && v.play();
    if (p && p.then) p.then(() => setTimeout(() => { try { v.pause(); } catch (e) {} }, 70)).catch(() => {});
  });
  v.src = "assets/avatar/talking.mp4";
  host.appendChild(video = v);
  try { v.load(); } catch (e) {}
}

// play a frame on the activate gesture so iOS will let it animate later
export function prime() {
  if (!video) return;
  const p = video.play && video.play();
  if (p && p.then) p.then(() => setTimeout(() => { try { video.pause(); } catch (e) {} }, 90)).catch(() => {});
}

export function setExpression(key) {
  if (EXPRESSIONS.indexOf(key) < 0) key = "calm";
  curExpr = key;
  if (exprImg) exprImg.src = "assets/avatar/" + key + ".png";
}

export function setTalking(on) {
  if (els.bgAvatar) els.bgAvatar.classList.toggle("talking", on);
  if (els.bgStatus) els.bgStatus.classList.toggle("live", on);
  if (videoOk && video) {
    video.style.display = on ? "block" : "none";
    if (on) { const p = video.play && video.play(); if (p && p.catch) p.catch(() => {}); }
    else if (!busy) { try { video.pause(); } catch (e) {} }
  } else if (exprImg) {
    // no video → flip the still between the talking face and the mood face
    exprImg.src = "assets/avatar/" + (on ? "talking" : curExpr) + ".png";
  }
}

export function setBusy(on) { busy = on; setTalking(on); }
