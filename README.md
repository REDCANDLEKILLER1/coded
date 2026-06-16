# CODED

> It always means something — and it's always 589.

A "decoder" web app. Drop in anything — a name, a tweet, a grocery list — and
CODED reads it, runs a dramatic gematria engine, prints a decryption
certificate, and reveals the hidden value the text was *always* pointing to:
**589**. It's hosted by **BG123**, a cartoon bear oracle with a memory, a mood,
and now — ears, a mouth, and a sense of balance.

The certificate is real arithmetic except for one reverse-derived
"ledger-alignment constant" (Λ) that makes every sum land exactly on 589.
That's the bit.

## Architecture

CODED is a modular, **dependency-free, no-build** ES-module app. The
intelligence is a set of small faculties feeding one orchestrator — a brain.

```
index.html            thin shell → loads src/main.js (type=module)
styles/               app.css (core) · ui.css (rebuild components)
src/
  main.js             the conductor: boots the world, wires brain → body
  config.js · util.js
  brain/
    perception        tokens, entities, sentiment, gematria metrics
    reasoner          the fold-to-589 engine
    certificate       proof + the 5 cipher lenses (all land on 589)
    memory            long-term + episodic + working (conversation threading)
    mood              drifting affect → drives word choice + avatar face
    intent            fast "what do you want" classifier
    persona           BG's voice: knowledge + adventure + anti-repeat + mood
    attention         context-aware ambient chatter
    brain             orchestrator the UI talks to: decode() / chat()
  senses/             voice (mouth) · ears (mic) · touch · tilt (gyro) · haptics · station (numbers-station audio)
  ui/                 matrix · splash · avatar · bubble · calculator · decodeShow · result · share · menu(+tutorial) · dom
  data/               content banks, incl. dialogue.js (hundreds of lines)
test/                 brain.test.mjs — headless unit tests (run with `npm test`)
```

`index.legacy.html` is the original single-file app, kept as a reference.

## Running it

No build step. Serve the folder over http (ES modules need a server, not `file://`):

```sh
python3 -m http.server 8000      # then open http://localhost:8000
# or:  npx serve .
# or:  npm start
```

## Testing

```sh
npm test     # headless brain tests (no browser needed)
```

## Art assets

```
assets/
  avatar/   calm.png talking.png thinking.png sly.png spooked.png proud.png  (BG's 6 moods)
  brand/    logo.png  splash.png
  game/     ledger-block.png  riddle-tile.png   (Part 2)
```

BG's face is driven by his mood (see `brain/mood.js` → `ui/avatar.js`); while he
speaks it flips to `talking.png`. If the art ever fails to load, the CSS fallback
face shows through — nothing breaks.

## Deploying

Any static host works (Vercel, Netlify, GitHub Pages, Cloudflare Pages). There's
no build step — push the folder.

---

CODED · it always means something — and it's always 589.
