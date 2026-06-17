// api/_lib.js — server-side GitHub-backed leaderboard storage.
// Files starting with "_" are NOT routes; this is shared by score.js + leaderboard.js.
// The GitHub token lives ONLY here (Vercel env var) — it never reaches the browser.
const GH = "https://api.github.com";

export function cfg() {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || "";
  const repo = process.env.SCORES_REPO || "REDCANDLEKILLER1/coded-scores";
  const branch = process.env.SCORES_BRANCH || "main";
  const path = process.env.SCORES_PATH || "leaderboard.json";
  return { token, repo, branch, path, ok: !!token };
}

function headers(token) {
  return {
    "Authorization": "Bearer " + token,
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "coded-leaderboard"
  };
}

// → { configured, scores, sha }
export async function readBoard() {
  const c = cfg();
  if (!c.ok) return { configured: false, scores: [], sha: null };
  const url = GH + "/repos/" + c.repo + "/contents/" + encodeURIComponent(c.path) + "?ref=" + encodeURIComponent(c.branch);
  const res = await fetch(url, { headers: headers(c.token), cache: "no-store" });
  if (res.status === 404) return { configured: true, scores: [], sha: null };  // file not created yet
  if (!res.ok) throw new Error("gh read " + res.status);
  const j = await res.json();
  let scores = [];
  try { scores = (JSON.parse(Buffer.from(j.content || "", "base64").toString("utf8")).scores) || []; } catch (e) { scores = []; }
  return { configured: true, scores, sha: j.sha };
}

// → { ok, conflict? }
export async function writeBoard(scores, sha, message) {
  const c = cfg();
  if (!c.ok) return { ok: false };
  const url = GH + "/repos/" + c.repo + "/contents/" + encodeURIComponent(c.path);
  const body = {
    message: message || "update leaderboard",
    content: Buffer.from(JSON.stringify({ scores }, null, 2)).toString("base64"),
    branch: c.branch
  };
  if (sha) body.sha = sha;
  const res = await fetch(url, { method: "PUT", headers: Object.assign(headers(c.token), { "Content-Type": "application/json" }), body: JSON.stringify(body) });
  if (res.status === 409 || res.status === 422) return { ok: false, conflict: true };  // sha race
  if (!res.ok) throw new Error("gh write " + res.status);
  return { ok: true };
}

export function cleanName(s) {
  s = String(s || "").toUpperCase().replace(/[^A-Z0-9 ]/g, "").replace(/\s+/g, " ").trim().slice(0, 12);
  return s || "ANON";
}
export function cleanId(s) { return String(s || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40); }
export function cleanScore(n) { n = Math.floor(Number(n)); if (!isFinite(n) || n < 0) return 0; return Math.min(n, 5000000); }
export function cleanGame(s) { s = String(s || "hunt").replace(/[^a-z0-9_-]/gi, "").slice(0, 24); return s || "hunt"; }
