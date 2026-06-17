// avatar.js — BG's face is the talking-loop VIDEO (assets/avatar/talking.mp4).
// It autoplays and loops continuously so the bear is ALWAYS visible in the head
// window (a paused video renders blank on mobile — that's what made him vanish).
// This mirrors the splash orb, which plays the same way and shows fine. The green
// glow (.talking class) is what marks when he's actually speaking. No mood stills.
// If the video can't load at all, the CSS fallback orb shows through.
import { els } from "./dom.js";

let video = null, videoOk = false;

function play() { if (!video) return; const p = video.play && video.play(); if (p && p.catch) p.catch(() => {}); }

export function mount() {
  const host = els.bgAvatar; if (!host) return;

  const fallback = host.querySelector(".bg-avatar-fallback");
  const v = document.createElement("video");
  v.className = "bg-video";
  v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("autoplay", ""); v.setAttribute("loop", ""); v.setAttribute("preload", "auto");
  v.onerror = () => { videoOk = false; if (v.parentNode) v.parentNode.removeChild(v); video = null; if (fallback) fallback.style.display = ""; };
  v.addEventListener("loadeddata", () => { videoOk = true; if (fallback) fallback.style.display = "none"; play(); });
  v.src = "assets/avatar/talking.mp4";
  host.appendChild(video = v);
  try { v.load(); } catch (e) {}
  play();
}

// re-trigger playback on the activate gesture so iOS lets it animate
export function prime() { play(); }

// kept as a no-op so mood-driven callers don't need to know the face is just video now
export function setExpression() {}

// the video always plays; "talking" just lights the glow + status dot
export function setTalking(on) {
  if (els.bgAvatar) els.bgAvatar.classList.toggle("talking", on);
  if (els.bgStatus) els.bgStatus.classList.toggle("live", on);
  if (videoOk) play();
}

export function setBusy(on) { setTalking(on); }
