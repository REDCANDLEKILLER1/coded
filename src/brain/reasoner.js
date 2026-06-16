// reasoner.js — the heart of the bit. Reads the input and composes a tailored,
// coherent "explanation" that always folds to 589, using real numbers from the
// text. This is the feature-clause engine, ported intact from the original.
import { EGGS } from "../data/eggs.js";
import { SNAKE_RE } from "../data/knowledge.js";
import { pick, esc, stripTags, truncate, randDigits, ordSum } from "../util.js";
import { detect, TOPIC_LABELS } from "./perception.js";

export function reason(text) {
  // ---- image branch ----
  if (/^🖼/.test(text) || /^\u{1F5BC}/u.test(text)) {
    var imgLine = pick([
      "I scanned every pixel — composition, noise, compression artifacts. They all fold to one number.",
      "Pixels don't lie. I ran the image through the same alignment the words get, and it resolved to <b>589</b>.",
      "An image is just numbers wearing a costume. Underneath the costume: <b>589</b>.",
      "I looked at what you uploaded. I won't say what I saw. I will say it equals <b>589</b>."
    ]);
    return { label: "THE IMAGE SPEAKS", html: imgLine, plain: stripTags(imgLine) };
  }
  // ---- the "exactly" guy: every number sprouts absurd decimals ----
  if (SNAKE_RE.test(text)) {
    var big = "589." + randDigits(28);
    var dollars = 300 + ((Math.random() * 80) | 0);
    var addr = (100 + ((Math.random() * 800) | 0)) + "." + randDigits(4);
    var line = pick([
      "It's not 589. It's exactly <b>" + big + "…</b>. You don't round. You have never once, in your entire life, rounded.",
      "Right — exactly <b>" + big + "…</b>. Same way it's never $" + dollars + ", it's $" + dollars + " and " + randDigits(4) + " cents, to be exact. Same way you don't live at " + addr.split(".")[0] + " — you live at <b>" + addr + "</b>, to be precise.",
      "Noted, to the last place: <b>" + big + "…</b>. While we're here — the rent is exactly <b>2." + randDigits(5) + "</b> to the second power, the bus arrives at 4." + randDigits(3) + " o'clock, and the coffee ran you <b>$3." + randDigits(4) + "</b>. Everything you touch grows a decimal and a “to be exact.”",
      "Correction: <b>" + big + "…</b>, exactly — not roughly, not “about,” not 589. Precisely that, all the way off the right edge of the screen, because you would accept nothing less.",
      "Sure. <b>" + big + "…</b>. And before you say it: yes, to the " + (2 + ((Math.random() * 7) | 0)) + "." + randDigits(3) + "th decimal place. I know how you are about this."
    ]);
    return { label: "EXACTLY", html: line, plain: stripTags(line), num: big };
  }
  // ---- easter eggs: specific phrases get a bespoke answer ----
  for (var e = 0; e < EGGS.length; e++) {
    if (EGGS[e].re.test(text)) { var eh = pick(EGGS[e].lines); return { label: EGGS[e].label, html: eh, plain: stripTags(eh), num: EGGS[e].num }; }
  }

  var d = detect(text);
  var people = d.people, gloss = d.gloss, topics = d.topics, has589 = d.has589,
      pos = d.pos, neg = d.neg, rel = d.rel, food = d.food, negWord = d.negWord,
      posWord = d.posWord, swears = d.swears, isQ = d.isQ, emoji = d.emoji, key = d.key, m = d.m;
  var snip = esc(truncate(text, 44));
  var ekey = esc(key);

  // ---- opener: quote it back ----
  var parts = [pick([
    "You handed me “" + snip + ".” I read every character.",
    "“" + snip + "” — received, parsed, understood.",
    "Logged: “" + snip + ".” Let's get into what it actually means.",
    "I sat with “" + snip + "” for a moment. Here's what surfaced.",
    "“" + snip + ".” Okay. I see what you did there, even if you don't yet.",
    "Input accepted: “" + snip + ".” Running it through everything I've got.",
    "You typed “" + snip + ".” The Ledger already knew, but go on.",
    "“" + snip + ".” Interesting choice. Let me show you why it isn't a choice at all."
  ])];

  // ---- feature clauses (the "reasoning"), in priority order ----
  var feats = [];
  if (people.length >= 2) {
    var heroes = people.filter(function (p) { return !p.villain; });
    var villains = people.filter(function (p) { return p.villain; });
    if (heroes.length && villains.length) feats.push(pick([
      "And look — you put <b>" + heroes[0].name + "</b> and <b>" + villains[0].name + "</b> in the same breath. That's the whole saga in one sentence: hero, antagonist, and the number that outlasts them both — <b>589</b>.",
      "<b>" + heroes[0].name + "</b> versus <b>" + villains[0].name + "</b>, right here in your text. The Ledger has watched this fight before; it ends, as always, on <b>589</b>."
    ]));
    else feats.push(pick([
      "Two names at once — <b>" + people[0].name + "</b> and <b>" + people[1].name + "</b>. When the Ledger sees a crowd like that, it stops pretending and just shows you <b>589</b>.",
      "You assembled a lineup: <b>" + people[0].name + "</b>, <b>" + people[1].name + "</b>. Coincidence? On this ledger, with these names? The sum is <b>589</b>."
    ]));
  } else {
    people.forEach(function (p) {
      if (p.villain) feats.push(pick([
        "You invoked <b>" + p.name + "</b> — " + p.note + ". So I did the traditional thing and subtracted " + p.name + " from the equation.",
        "<b>" + p.name + "</b> appears — " + p.note + ". Noted, flagged, and quietly removed from the sum, as is custom.",
        "Ah, <b>" + p.name + "</b> — " + p.note + ". The Ledger files that one under “temporary” and moves on."
      ]));
      else feats.push(pick([
        "And you named <b>" + p.name + "</b> — " + p.note + ". The Ledger always perks up for that one.",
        "You dropped <b>" + p.name + "</b> — " + p.note + ". I felt the chain lean in.",
        "<b>" + p.name + "</b>, you said — " + p.note + ". Good company to keep inside a decode."
      ]));
    });
  }
  if (has589) feats.push(pick([
    "Hold on — you literally typed <b>589</b>. The mask is off. You're not decoding anymore; you're confessing. I respect it.",
    "You put <b>589</b> right there in plain sight. Bold. There's nothing left for me to hide — you already found it.",
    "I see the <b>589</b> sitting in the text. Either you know, or the Ledger is writing through you. Both work for me."
  ]));
  if (gloss.length) feats.push(pick([
    "You speak the language — I caught " + gloss.slice(0, 3).join(", ") + ". Respect; that tells me you half-know where this ends.",
    "Fluent, clearly — " + gloss.slice(0, 3).join(", ") + " in one breath. You already feel where this lands.",
    "You're not new here. " + gloss.slice(0, 3).join(", ") + ", all detected. The vocabulary gives you away.",
    "I clocked the dialect: " + gloss.slice(0, 3).join(", ") + ". So we can skip the basics, then."
  ]));
  if (isQ) feats.push(pick([
    "And you asked a question. Convenient — the Ledger returns exactly one answer to every question ever posed.",
    "A question, then. Bold. The Ledger only stocks one answer, but it's a good one.",
    "You asked. As ever, the reply comes back as the same single figure it always does."
  ]));
  if (rel && neg) feats.push(pick([
    "This one's personal. Matters of the heart route through the same rails as matters of the ledger, and both settle eventually.",
    "There's a person and a wound in here. The good news: the Ledger is patient, and so, eventually, are you.",
    "Heartbreak detected. It compresses well — everything that hurts this much was always carrying a number."
  ]));
  else if (rel) feats.push(pick([
    "There are people in this. People are just wallets that remember things.",
    "Someone specific lives in this text. Relationships and ledgers keep the same kind of balance.",
    "I notice the human attachment. Even those reconcile, given enough blocks."
  ]));
  if (neg && !rel) feats.push(pick([
    "There's weight here — I can feel the “" + esc(negWord || "heaviness") + ".” Good news: pain compresses beautifully. It folds into clean signal.",
    "The “" + esc(negWord || "heaviness") + "” comes through loud. Heavy inputs make the cleanest signals, oddly enough.",
    "I register the “" + esc(negWord || "weight") + ".” Don't worry — the Ledger metabolizes that into a number too."
  ]));
  if (pos) feats.push(pick([
    "The tone runs bullish (“" + esc(posWord || "hope") + "”). The Ledger rewards optimism, or at least it screenshots it.",
    "I taste the “" + esc(posWord || "hope") + ".” Optimism reads green on every instrument I have.",
    "Good energy in here — “" + esc(posWord || "hope") + ".” The chain likes that, or at least remembers it fondly."
  ]));
  for (var tj = 0; tj < topics.length && tj < 2; tj++) feats.push(pick(topics[tj].lines));
  if (food) feats.push(pick([
    "Even a " + ekey + " has a cost basis, if you hold it long enough.",
    "Yes, I noticed the snack. Everything's an asset class eventually, including " + ekey + ".",
    "Food in the input. Don't laugh — a " + ekey + " is just deferred energy, and energy prices in."
  ]));
  if (swears) feats.push(pick([
    "Strong language noted and respected. The Ledger has processed far worse at 3 a.m.",
    "I'll allow the profanity — conviction usually swears a little.",
    "The expletive is logged, uncensored. The chain has heard it all, and louder."
  ]));
  if (emoji) feats.push(pick([
    "That " + emoji + " wasn't decoration. It was a key. I used it.",
    "I decoded the " + emoji + " too — emoji carry weight, and that one carried some.",
    "The " + emoji + " is doing more work than your words realize. Counted."
  ]));
  if (Math.random() < 0.22) {
    var dow = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()];
    feats.push(pick([
      "Also — it's " + dow + ", and " + dow + "s settle differently. I factored that in.",
      "Worth noting: today is " + dow + ". The Ledger runs a particular mood on a " + dow + ".",
      "Small thing — it's " + dow + ". " + dow + " energy is already priced in."
    ]));
  }
  if (!feats.length) {
    feats.push(pick([
      "On the surface it looks mundane — " + (m.W > 1 ? ("a string of " + m.W + " words") : "a single word") + ", nothing flashing. But mundane is just encrypted. The boring entries hide the cleanest signal.",
      "Nothing obvious jumps out, which is exactly how the important ones disguise themselves. So I looked underneath.",
      "No flashing entities, no slang, no tells — which is suspicious. The plain ones always hide the most."
    ]));
  }

  // ---- the fold to 589 (uses real numbers from the text) ----
  var ks = ordSum(key), gap = 589 - ks, bridge;
  if (ks === 589) bridge = "And here's the tell: “" + ekey + "” by itself already sums to <b>589</b>. You wrote the answer and didn't notice.";
  else if (gap > 0) bridge = pick([
    "Watch: “" + ekey + "” carries an ordinal weight of " + ks + " — exactly " + gap + " short of the only number that matters. And " + gap + " is precisely the slack the escrow was minted to cover. Add it back: <b>589</b>.",
    "Here's the mechanism: “" + ekey + "” weighs " + ks + ". The Ledger supplies the missing " + gap + " — it always keeps " + gap + " in reserve for exactly this — and you land on <b>589</b>.",
    "Run it: “" + ekey + "” = " + ks + ". Fold in the " + gap + " the alignment constant was holding back, and the whole thing snaps to <b>589</b>.",
    "“" + ekey + "” scores " + ks + ", which is " + gap + " from home. Conveniently, " + gap + " is what the ledger had set aside. Sum: <b>589</b>."
  ]);
  else bridge = pick([
    "“" + ekey + "” overshoots at " + ks + ". Fold the excess back through the ledger-alignment constant and it settles, where it always settles, on <b>589</b>.",
    "“" + ekey + "” runs hot at " + ks + " — over the line. Trim the overflow through Λ and it cools right down to <b>589</b>."
  ]);

  var closer = (Math.random() < 0.5) ? (" " + pick([
    "Not financial advice. Obviously.",
    "The certificate's below if you don't believe me — it checks out.",
    "I'd explain further, but the escrow asked me not to.",
    "Anyway: 589. Always was.",
    "Don't thank me. Thank the pattern.",
    "Screenshot it. You'll want this one later.",
    "Peer-reviewed by four million nodes while you read this.",
    "I could be wrong. I have never once been wrong."
  ])) : "";

  var html = [parts[0]].concat(feats.slice(0, 4)).concat([bridge]).join(" ") + closer;

  var label = "THE HIDDEN VALUE";
  if (has589) label = "YOU ALREADY KNOW";
  else if (people.length) label = people[0].villain ? "THE SAGA" : people[0].name.toUpperCase();
  else if (gloss.length) label = "FELLOW TRAVELER";
  else if (isQ) label = "THE ANSWER";
  else if (rel) label = "MATTERS OF THE HEART";
  else if (topics.length) label = TOPIC_LABELS[topics[0].cat] || "DECODED";
  else if (neg) label = "THE HEAVY ONE";
  else if (pos) label = "CERTIFIED BULLISH";
  else if (food) label = "EVEN THIS";

  return { label: label, html: html, plain: stripTags(html) };
}
