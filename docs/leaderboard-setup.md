# Global leaderboard — one-time setup

The game already works without this (scores save per-device). To switch on the
**global** board, the serverless API needs a GitHub token. The token lives only
in Vercel env vars — it never reaches the browser.

Scores are stored **in this same repo**, on a dedicated **`scores` branch**
(file: `leaderboard.json`). That branch is set to never deploy (see
`vercel.json` → `git.deploymentEnabled`), so writing scores never rebuilds the
app. The `scores` branch + seed file are already created.

## The only step left: a token + one env var
1. **Mint a fine-grained token** at
   https://github.com/settings/tokens?type=beta →
   - Repository access: **Only `REDCANDLEKILLER1/coded`**
   - Permissions: **Contents → Read and write**
   - Copy the `github_pat_…`.
2. In **Vercel** (the `coded-hdue` project, and `coded` if you use it) →
   Settings → **Environment Variables** (Production + Preview):

   | Name        | Value                |
   |-------------|----------------------|
   | `GH_TOKEN`  | the token from step 1 |

   Then **Redeploy**. That's it — the “🏆 GLOBAL HIGH SCORES” list fills in.

Defaults already point at this repo, so `GH_TOKEN` is the only variable you must
set. (Optional overrides: `SCORES_REPO`, `SCORES_BRANCH` = `scores`,
`SCORES_PATH` = `leaderboard.json`.)

## Notes
- Only a player's **personal best** is posted (one row per device id); capped to
  the top 200 in the file.
- A token with Contents-write on `coded` can technically write anywhere in the
  repo, so it's slightly less locked-down than a separate scores repo would be —
  but it stays server-side in Vercel and is never exposed to the browser.
- If the token isn't set, reads return an empty board and posts no-op — the game
  still plays on local high scores, so nothing breaks before setup.
