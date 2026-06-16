// matrix.js — the falling-glyph rain. Ported from the original, plus a tilt hook
// so the gyro can parallax it. ~22fps for battery.
import { els, reduceMotion } from "./dom.js";

const canvas = els.matrix;
const ctx = canvas.getContext("2d");
const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノﾊﾋﾌﾍﾎ0123456789XRP589$".split("");
let fontSize, columns, drops, dpr, rafId = null, last = 0;
let tiltX = 0, tiltY = 0;

function size() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fontSize = window.innerWidth < 520 ? 14 : 16;
  columns = Math.ceil(window.innerWidth / fontSize);
  drops = new Array(columns);
  for (let i = 0; i < columns; i++) drops[i] = Math.random() * -50;
}

function draw() {
  ctx.fillStyle = "rgba(2,6,11,0.06)";
  ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
  ctx.font = "bold " + fontSize + "px monospace";
  for (let i = 0; i < columns; i++) {
    const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
    const x = i * fontSize;
    const y = drops[i] * fontSize;
    if (Math.random() > 0.94) ctx.fillStyle = "rgba(225,255,242,0.98)";
    else ctx.fillStyle = "rgba(37,245,154," + (0.72 + Math.random() * 0.28).toFixed(2) + ")";
    ctx.fillText(ch, x, y);
    if (y > window.innerHeight && Math.random() > 0.975) drops[i] = 0;
    drops[i] += 1;
  }
}

function loop(t) {
  rafId = requestAnimationFrame(loop);
  if (t - last < 45) return;
  last = t;
  draw();
}

// gyro parallax: nudge the whole canvas a few px based on tilt
export function setTilt(x, y) {
  tiltX = Math.max(-1, Math.min(1, x));
  tiltY = Math.max(-1, Math.min(1, y));
  canvas.style.transform = "translate(" + (tiltX * 14).toFixed(1) + "px," + (tiltY * 14).toFixed(1) + "px) scale(1.03)";
}

export function initMatrix() {
  size();
  if (reduceMotion) { ctx.fillStyle = "#02060b"; ctx.fillRect(0, 0, window.innerWidth, window.innerHeight); draw(); }
  else rafId = requestAnimationFrame(loop);
  let rsz;
  window.addEventListener("resize", () => { clearTimeout(rsz); rsz = setTimeout(size, 150); });
}
