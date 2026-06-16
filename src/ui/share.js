// share.js — the certificate as a screenshot-perfect PNG card, plus URL
// permalinks so every decode is a link you can dare a friend to open.
import { els, toast } from "./dom.js";
import { getShareText } from "./result.js";

export function pushPermalink(text) {
  try {
    const h = "#d=" + encodeURIComponent(text).slice(0, 600);
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search + h);
    else location.hash = h;
  } catch (e) {}
}
export function readHash() {
  const m = /[#&]d=([^&]+)/.exec(location.hash || "");
  if (!m) return null;
  try { return decodeURIComponent(m[1]); } catch (e) { return null; }
}

function drawCard(cert) {
  const lines = cert.split("\n");
  const W = 1080, padX = 64, lh = 30, headH = 250, footH = 170;
  const H = headH + footH + lines.length * lh + 30;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  g.fillStyle = "#02060b"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(37,245,154,0.35)"; g.lineWidth = 2; g.strokeRect(18, 18, W - 36, H - 36);
  g.textAlign = "center";
  g.fillStyle = "#25f59a"; g.font = "800 96px Orbitron, system-ui, sans-serif"; g.fillText("CODED", W / 2, 132);
  g.fillStyle = "#6fae8e"; g.font = "600 24px ui-monospace, monospace"; g.fillText("DECRYPTION CERTIFICATE", W / 2, 178);
  g.fillStyle = "rgba(54,163,255,0.92)"; g.fillText("it always means something — and it's always 589", W / 2, 214);
  g.textAlign = "left"; g.font = "20px ui-monospace, 'SFMono-Regular', Menlo, monospace";
  let y = headH + 6;
  for (let i = 0; i < lines.length; i++) {
    g.fillStyle = /CONFIRMED|589/.test(lines[i]) ? "#ffd24a" : "#9ff5cf";
    g.fillText(lines[i], padX, y); y += lh;
  }
  g.textAlign = "center"; g.fillStyle = "#25f59a"; g.font = "800 118px Orbitron, system-ui, sans-serif";
  g.fillText("589", W / 2, H - 54);
  cv.toBlob((blob) => {
    if (!blob) { toast("card render failed"); return; }
    let file = null;
    try { file = new File([blob], "coded-589.png", { type: "image/png" }); } catch (e) {}
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], text: "decoded with CODED — it always equals 589" }).catch(() => {});
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "coded-589.png";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast("card saved — go post it");
    }
  }, "image/png");
}

export function initShare() {
  if (els.copyBtn) els.copyBtn.addEventListener("click", () => {
    const txt = getShareText();
    const done = () => toast("copied — go start a thread");
    const fail = () => {
      const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("couldn't copy (the ledger blocked it)"); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(fail);
    else fail();
  });
  if (els.cardBtn) els.cardBtn.addEventListener("click", () => { if (els.proof.textContent) drawCard(els.proof.textContent); });
  if (els.linkBtn) els.linkBtn.addEventListener("click", () => {
    const done = () => toast("link copied — dare a friend to open it");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done).catch(done);
    else done();
  });
}
