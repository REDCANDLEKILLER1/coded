// leaderboard.js (client) — talks to /api for the global high-score board.
// A random per-device id keeps "best per player" stable even if two people pick
// the same initials. Everything degrades gracefully: if the API isn't reachable
// (or the global board isn't switched on yet), the game still plays on local best.
const PID_KEY = "coded_pid", NAME_KEY = "coded_player_name";

function rid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }

export function myId() {
  let v = "";
  try { v = localStorage.getItem(PID_KEY) || ""; if (!v) { v = rid(); localStorage.setItem(PID_KEY, v); } }
  catch (e) { v = v || rid(); }
  return v;
}
export function getName() { try { return localStorage.getItem(NAME_KEY) || ""; } catch (e) { return ""; } }
export function setName(n) { try { localStorage.setItem(NAME_KEY, n); } catch (e) {} }

export async function fetchTop(game, limit) {
  try {
    const r = await fetch("/api/leaderboard?game=" + encodeURIComponent(game || "hunt") + "&limit=" + (limit || 50));
    if (!r.ok) return null;
    return await r.json();          // { ok, configured, scores }
  } catch (e) { return null; }
}

export async function submitScore(game, score, name) {
  try {
    const r = await fetch("/api/score", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: myId(), name: name || getName() || "ANON", score, game: game || "hunt" })
    });
    if (!r.ok) return null;
    return await r.json();          // { ok, configured, scores, rank, best }
  } catch (e) { return null; }
}
