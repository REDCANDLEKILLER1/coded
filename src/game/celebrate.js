// celebrate.js — the level-up "big deal." BG pops up on his talking video (he's
// actually talking on it), a congrats line types out, sparkles fly, and a little
// bling-bling-bling plays. Tap (or wait) to continue to the next level.
let actx = null;

function bling() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    actx = actx || new AC();
    if (actx.state === "suspended") actx.resume();
    const now = actx.currentTime;
    [784, 988, 1319, 1568].forEach((f, i) => {             // G5 B5 E6 G6 — ascending sparkle
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = "triangle"; o.frequency.value = f;
      const t0 = now + i * 0.11;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.30);
      o.connect(g); g.connect(actx.destination);
      o.start(t0); o.stop(t0 + 0.32);
    });
  } catch (e) {}
}

// levelUp(parent, { level, line, voice?, onDone? }) → { finish() }
export function levelUp(parent, opts) {
  opts = opts || {};
  const wrap = document.createElement("div"); wrap.className = "lvlup";
  let sparks = "";
  for (let i = 0; i < 16; i++) {
    sparks += "<i style='left:" + (Math.random() * 100).toFixed(1) + "%;top:" + (40 + Math.random() * 30).toFixed(1) +
      "%;--dx:" + ((Math.random() * 220 - 110) | 0) + "px;--dy:" + (-(120 + Math.random() * 160) | 0) +
      "px;--dl:" + (Math.random() * 0.35).toFixed(2) + "s'></i>";
  }
  wrap.innerHTML =
    "<div class='lvlup-spark'>" + sparks + "</div>" +
    "<div class='lvlup-card'>" +
      "<div class='lvlup-badge'>LEVEL " + opts.level + "</div>" +
      "<div class='lvlup-bear'><video muted loop autoplay playsinline></video><span class='lvlup-bear-fallback'></span></div>" +
      "<div class='lvlup-bubble'></div>" +
      "<div class='lvlup-cont'>tap to continue ▸</div>" +
    "</div>";
  parent.appendChild(wrap);

  const vid = wrap.querySelector("video");
  vid.muted = true; vid.setAttribute("muted", ""); vid.setAttribute("playsinline", "");
  vid.onloadeddata = () => { const fb = wrap.querySelector(".lvlup-bear-fallback"); if (fb) fb.style.display = "none"; };
  vid.src = "assets/avatar/talking.mp4";
  const pr = vid.play && vid.play(); if (pr && pr.catch) pr.catch(() => {});

  const bub = wrap.querySelector(".lvlup-bubble");
  const line = opts.line || "level up.";
  let i = 0;
  (function typ() { if (i <= line.length) { bub.textContent = line.slice(0, i++); setTimeout(typ, 24); } })();

  bling();
  if (opts.voice) { try { opts.voice(line); } catch (e) {} }

  let done = false;
  function finish() {
    if (done) return; done = true;
    clearTimeout(timer);
    try { vid.pause(); } catch (e) {}
    wrap.classList.add("out");
    setTimeout(() => { if (wrap.parentNode) wrap.remove(); if (opts.onDone) opts.onDone(); }, 220);
  }
  const timer = setTimeout(finish, Math.max(2600, line.length * 46));
  wrap.addEventListener("click", finish);
  return { finish };
}
