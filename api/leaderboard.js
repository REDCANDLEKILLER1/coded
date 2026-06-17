// GET /api/leaderboard?game=hunt&limit=50 → { ok, configured, scores:[{name,score,id}] }
import { readBoard, cleanGame } from "./_lib.js";

export default async function handler(req, res) {
  try {
    const q = req.query || {};
    const game = cleanGame(q.game || "hunt");
    let limit = parseInt(q.limit, 10); if (!(limit > 0)) limit = 50; limit = Math.min(limit, 100);
    const { configured, scores } = await readBoard();
    const top = scores
      .filter((s) => s.game === game)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((s) => ({ name: s.name, score: s.score, id: s.id }));
    res.setHeader("Cache-Control", "public, max-age=10, s-maxage=10");
    res.status(200).json({ ok: true, configured, scores: top });
  } catch (e) {
    res.status(200).json({ ok: false, configured: true, scores: [] });
  }
}
