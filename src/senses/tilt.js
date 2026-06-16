// tilt.js — BG's sense of balance. DeviceOrientation → parallax; DeviceMotion →
// shake-to-decode. Android grants on a secure origin; iOS 13+ needs a one-time
// permission tap (handled via requestPermission on a user gesture).
let started = false, onTiltCb = null, onShakeCb = null, lastShake = 0;

export const supported = typeof window !== "undefined" && ("DeviceOrientationEvent" in window || "DeviceMotionEvent" in window);

export function needsPermission() {
  return !!(typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function");
}

export async function requestPermission() {
  try {
    if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission) {
      const r = await DeviceOrientationEvent.requestPermission();
      if (r !== "granted") return false;
    }
    if (typeof DeviceMotionEvent !== "undefined" && DeviceMotionEvent.requestPermission) {
      try { await DeviceMotionEvent.requestPermission(); } catch (e) {}
    }
    return true;
  } catch (e) { return false; }
}

function handleOrient(e) {
  if (!onTiltCb) return;
  // gamma: left/right (-90..90), beta: front/back (-180..180)
  const x = Math.max(-1, Math.min(1, (e.gamma || 0) / 35));
  const y = Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 35));
  onTiltCb(x, y);
}
function handleMotion(e) {
  if (!onShakeCb) return;
  const a = e.accelerationIncludingGravity; if (!a) return;
  const mag = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
  const now = Date.now();
  if (mag > 38 && now - lastShake > 1400) { lastShake = now; onShakeCb(); }
}

export function start({ onTilt, onShake } = {}) {
  onTiltCb = onTilt; onShakeCb = onShake;
  if (started) return;
  started = true;
  window.addEventListener("deviceorientation", handleOrient, true);
  window.addEventListener("devicemotion", handleMotion, true);
}
export function stop() {
  window.removeEventListener("deviceorientation", handleOrient, true);
  window.removeEventListener("devicemotion", handleMotion, true);
  started = false;
}
