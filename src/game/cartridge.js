// cartridge.js — a generic full-screen game modal that sits OVER the console,
// so the decoder underneath is never touched. One per game, reused on reopen.
export function createCartridge(title) {
  const root = document.createElement("div"); root.className = "cartridge";
  const bar = document.createElement("div"); bar.className = "cartridge-bar";
  const t = document.createElement("div"); t.className = "cartridge-title"; t.textContent = title;
  const hud = document.createElement("div"); hud.className = "cartridge-hud";
  const close = document.createElement("button"); close.className = "cartridge-close"; close.setAttribute("aria-label", "Close"); close.textContent = "✕";
  bar.appendChild(t); bar.appendChild(hud); bar.appendChild(close);
  const body = document.createElement("div"); body.className = "cartridge-body";
  root.appendChild(bar); root.appendChild(body);
  document.body.appendChild(root);

  let onClose = null;
  const api = {
    body,
    setTitle(s) { t.textContent = s; },
    setHud(s) { hud.textContent = s; },
    onClose(fn) { onClose = fn; },
    open() { root.classList.add("show"); },
    close() { root.classList.remove("show"); const cb = onClose; onClose = null; body.innerHTML = ""; if (cb) cb(); }
  };
  close.addEventListener("click", () => api.close());
  return api;
}
