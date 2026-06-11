# CODED

> It always means something. (It always equals 589.)

A parody "decoder" web app. Drop in anything — a name, a tweet, a grocery
list — and CODED runs a fake gematria engine, prints a dramatic decryption
certificate, and reveals the hidden value the text was *always* pointing to.

The certificate is real arithmetic except for one reverse-derived
"ledger-alignment constant" (Λ) that makes every sum land exactly on the
target. That's the joke.

## Running it

It's a single, dependency-free `index.html`. Open it in a browser:

```sh
open index.html
```

Or serve it locally:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying

Any static host works (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
There's no build step — `index.html` is the whole app.

---

CODED is a parody. The patterns are not real. Neither is the certainty.
