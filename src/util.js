// util.js — tiny dependency-free helpers shared across the brain.
// Pure functions only (no DOM), so the whole engine is unit-testable in Node.

export function pick(a) { return a[(Math.random() * a.length) | 0]; }
export function clamp(n, lo, hi) { return n < lo ? lo : n > hi ? hi : n; }

export function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
export function stripTags(s) { return String(s).replace(/<[^>]*>/g, ""); }
export function truncate(s, n) {
  s = String(s).replace(/\s+/g, " ").trim();
  return s.length > n ? s.slice(0, n - 1) + "…" : s;
}
export function pad(s, n) { s = String(s); while (s.length < n) s += " "; return s; }

export function commas(n) {
  var neg = n < 0; n = Math.abs(Math.round(n));
  var s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (neg ? "−" : "") + s;
}
export function digitRoot(n) { n = Math.abs(Math.round(n)); return n === 0 ? 0 : 1 + ((n - 1) % 9); }

export function fnvHex(str) {
  var h = 0x811c9dc5 >>> 0;
  for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return ("0000000" + h.toString(16)).slice(-8).toUpperCase();
}
export function hashStr(s) {
  var h = 0, i; s = s || "589";
  for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}
export function randDigits(n) { var s = ""; for (var i = 0; i < n; i++) s += (Math.random() * 10) | 0; return s; }

// ordinal gematria of a word: a=1 … z=26, summed.
export function ordSum(w) {
  var s = 0;
  for (var i = 0; i < w.length; i++) { var c = w.charCodeAt(i) | 32; if (c >= 97 && c <= 122) s += c - 96; }
  return s;
}

// An anti-repeat picker: avoids returning the same line twice in a row from a pool.
// Keeps a tiny per-pool history so short banks don't feel like a loop.
export function makePicker(memory) {
  var seen = memory || {};
  return function pickFresh(pool, key) {
    if (!pool || !pool.length) return "";
    if (pool.length === 1) return pool[0];
    key = key || "_";
    var recent = seen[key] || (seen[key] = []);
    var avoid = Math.min(recent.length, Math.max(1, (pool.length / 2) | 0));
    var tries = 0, idx;
    do { idx = (Math.random() * pool.length) | 0; tries++; }
    while (tries < 12 && recent.slice(-avoid).indexOf(idx) >= 0);
    recent.push(idx); if (recent.length > 24) recent.shift();
    return pool[idx];
  };
}
