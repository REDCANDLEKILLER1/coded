# Global leaderboard — one-time setup

The game already works without this (scores save per-device). To switch on the
**global** board, the serverless API needs a GitHub token + a place to store
scores. The token lives only in Vercel env vars — it never reaches the browser.

## 1. Create a scores repo
Make a new GitHub repo to hold the scores file, e.g. **`coded-scores`** (private
is fine). Keep it separate from the app repo so score commits don't trigger app
redeploys. You don't need to add any files — the API creates `leaderboard.json`
on the first posted score.

## 2. Create a fine-grained token
GitHub → Settings → Developer settings → **Fine-grained personal access tokens**:
- Repository access: **Only select repositories → `coded-scores`**
- Permissions: **Contents → Read and write**
- Copy the token (starts with `github_pat_…`).

## 3. Add env vars in Vercel
Project → Settings → **Environment Variables** (add to Production + Preview), for
**both** the `coded` and `coded-hdue` projects if you use both:

| Name           | Value                                   |
|----------------|-----------------------------------------|
| `GH_TOKEN`     | the fine-grained token from step 2      |
| `SCORES_REPO`  | `REDCANDLEKILLER1/coded-scores`         |

Optional: `SCORES_BRANCH` (default `main`), `SCORES_PATH` (default `leaderboard.json`).

Redeploy. That's it — the “🏆 GLOBAL HIGH SCORES” list will start filling in.

## How it behaves
- Only a player's **personal best** is posted (one row per device id), so even a
  million players is one small row each — capped to the top 200 in the file.
- Reads are cached ~10s. Concurrent posts retry on GitHub's sha race.
- If the token isn't set, reads return an empty board and posts no-op — the game
  still plays on local high scores, so nothing breaks before setup.
