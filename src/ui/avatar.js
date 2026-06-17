// avatar.js — BG's face is just the talking-loop VIDEO (assets/avatar/talking.mp4).
// It plays while he speaks so his mouth moves, and pauses on a frame at rest.
// No mood stills — the video has him talking, and that's enough. If the video
// can't play at all, the CSS fallback orb shows through. Nothing breaks.
import { els } from "./dom.js";

let video = null, videoOk = false, busy = false;

export function mount() {
  const host = els.bgAvatar; if (!host) return;

  const fallback = host.querySelector(".bg-avatar-fallback");
  const v = document.createElement("video");
  v.className = "bg-video"; v.muted = true; v.loop = true; v.playsInline = true;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("loop", ""); v.setAttribute("preload", "auto");
  v.onerror = () => { videoOk = false; if (v.parentNode) v.parentNode.removeChild(v); video = null; if (fallback) fallback.style.display = ""; };
  v.addEventListener("loadeddata", () => {
    videoOk = true;
    if (fallback) fallback.style.display = "none";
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

// kept as a no-op so mood-driven callers don't need to know the face is just video now
export function setExpression() {}

export function setTalking(on) {
  if (els.bgAvatar) els.bgAvatar.classList.toggle("talking", on);
  if (els.bgStatus) els.bgStatus.classList.toggle("live", on);
  if (videoOk && video) {
    if (on) { const p = video.play && video.play(); if (p && p.catch) p.catch(() => {}); }
    else if (!busy) { try { video.pause(); } catch (e) {} }
  }
}

export function setBusy(on) { busy = on; setTalking(on); }
