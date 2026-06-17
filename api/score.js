// POST /api/score  { id, name, score, game } → { ok, configured, scores, rank, best }
// Keeps the BEST score per player id, per game. Only a genuine personal best
// changes anything. Retries on the GitHub sha race so concurrent posts don't clobber.
import { readBoard, writeBoard, cleanName, cleanId, cleanScore, cleanGame } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "POST") { res.status(405).json({ ok: false, error: "POST only" }); return; }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};
  const id = cleanId(body.id);
  const name = cleanName(body.name);
  const score = cleanScore(body.score);
  const game = cleanGame(body.game);
  if (!id || score <= 0) { res.status(200).json({ ok: false, error: "invalid" }); return; }

  try {
    let saved = false, scores = [];
    for (let attempt = 0; attempt < 5 && !saved; attempt++) {
      const board = await readBoard();
      if (!board.configured) { res.status(200).json({ ok: false, configured: false }); return; }
      scores = board.scores.slice();

      const idx = scores.findIndex((s) => s.id === id && s.game === game);
      if (idx >= 0) {
        if (score > scores[idx].score) scores[idx] = { id, name, score, game, at: Date.now() };
        else scores[idx].name = name;   // not a new best — just keep their name current
      } else {
        scores.push({ id, name, score, game, at: Date.now() });
      }

      // keep each game's top 200 so the file stays small
      const byGame = {};
      for (const s of scores) (byGame[s.game] = byGame[s.game] || []).push(s);
      let merged = [];
      for (const g of Object.keys(byGame)) merged = merged.concat(byGame[g].sort((a, b) => b.score - a.score).slice(0, 200));
      scores = merged;

      const w = await writeBoard(scores, board.sha, "score: " + name + " " + score + " (" + game + ")");
      if (w.ok) saved = true;
      else if (!w.conflict) { res.status(200).json({ ok: false }); return; }
      // conflict → loop and retry against fresh sha
    }

    const top = scores.filter((s) => s.game === game).sort((a, b) => b.score - a.score).slice(0, 50)
      .map((s) => ({ name: s.name, score: s.score, id: s.id }));
    const rank = (top.findIndex((s) => s.id === id) + 1) || null;
    const mine = scores.find((s) => s.id === id && s.game === game);
    res.status(200).json({ ok: saved, configured: true, scores: top, rank, best: mine ? mine.score : score });
  } catch (e) {
    res.status(200).json({ ok: false, error: "server" });
  }
}
