// pwa.js — service-worker registration, FORCE-UPDATE flow, and the install prompt.
//
// Force update: we register the SW, then re-check for a new version every time
// the app is opened or refocused. The SW skips waiting + claims clients, so a
// new build takes control immediately and fires `controllerchange` — at which
// point we reload once to swap the user onto the fresh code. We only reload when
// a controller already existed (i.e. a genuine update), never on first install.

let deferredPrompt = null;     // captured beforeinstallprompt event
let installChanged = null;     // callback so the menu can refresh its row

export function onInstallAvailabilityChange(fn) { installChanged = fn; }
export function canInstall() { return !!deferredPrompt; }
export function isInstalled() {
  return window.matchMedia && window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
}

// iOS Safari never fires beforeinstallprompt — install is manual (Share → Add to
// Home Screen). Detect iOS (incl. iPadOS, which masquerades as desktop Safari) so
// the menu can offer step-by-step instructions instead of a dead prompt.
export function isIOS() {
  const ua = navigator.userAgent || navigator.vendor || "";
  if (/iPad|iPhone|iPod/.test(ua)) return true;
  return navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1;
}
export function iosInstallAvailable() { return isIOS() && !isInstalled(); }

export async function promptInstall() {
  if (!deferredPrompt) return false;
  const ev = deferredPrompt; deferredPrompt = null;
  ev.prompt();
  try { await ev.userChoice; } catch (e) {}
  if (installChanged) installChanged();
  return true;
}

export function initPWA() {
  // install prompt plumbing
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installChanged) installChanged();
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    if (installChanged) installChanged();
  });

  if (!("serviceWorker" in navigator)) return;

  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloading) return;
    reloading = true;
    // only reload for a real update — never on the very first install
    if (hadController) window.location.reload();
  });

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").then((reg) => {
      // if a new worker is already waiting, activate it now
      if (reg.waiting && navigator.serviceWorker.controller) reg.waiting.postMessage("SKIP_WAITING");
      reg.addEventListener("updatefound", () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener("statechange", () => {
          if (nw.state === "installed" && navigator.serviceWorker.controller) nw.postMessage("SKIP_WAITING");
        });
      });

      // re-check for updates when the app is opened/refocused, and hourly
      const check = () => { reg.update().catch(() => {}); };
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
      window.addEventListener("focus", check);
      setInterval(check, 60 * 60 * 1000);
    }).catch(() => {});
  });
}
