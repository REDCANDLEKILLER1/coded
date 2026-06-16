// splash.js — the boot/start screen: BG "types" a coded greeting, an orb pulses,
// and a tap wakes the terminal. Ported from the original.
import { els } from "./dom.js";

const ORB_URL = "https://ipfs.filebase.io/ipfs/QmYATWoGweyqbkJPXkdqHbDMb5wWic3pbFrD3E2X2Jnqbz";

function splashTalk() {
  const sp = els.splashSpeech; if (!sp) return;
  const line = "tick… tick… 5·8·9. the ledger's been waiting for you since 2017. tap to wake me.";
  sp.classList.add("show");
  let i = 0;
  (function typ() {
    if (i <= line.length) {
      sp.innerHTML = line.slice(0, i).replace(/</g, "&lt;") + '<span class="cur">▍</span>';
      i++; setTimeout(typ, 28 + Math.random() * 46);
    } else sp.textContent = line;
  })();
}

function mountOrb() {
  const host = els.orbMedia; if (!host) return;
  const v = document.createElement("video");
  v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("autoplay", ""); v.setAttribute("loop", ""); v.setAttribute("preload", "auto");
  v.onerror = tryImage; v.src = ORB_URL; host.appendChild(v);
  const pr = v.play && v.play(); if (pr && pr.catch) pr.catch(() => {});
  function tryImage() {
    host.innerHTML = "";
    const im = new Image(); im.alt = "";
    im.onerror = () => host.classList.add("orb-fallback");
    im.src = ORB_URL; host.appendChild(im);
  }
}

export function initSplash(onStart) {
  let started = false;
  function startApp() {
    if (started || !els.splash || els.splash.classList.contains("hidden")) return;
    started = true;
    els.splash.classList.add("hidden");
    if (els.bar) setTimeout(() => els.bar.classList.add("boot-done"), 1700);
    if (onStart) onStart();
  }
  if (els.startBtn) els.startBtn.addEventListener("click", startApp);
  if (els.startActivate) els.startActivate.addEventListener("click", startApp);
  mountOrb();
  setTimeout(splashTalk, 700);
}
