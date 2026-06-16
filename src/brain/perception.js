// perception.js — the senses of the brain: turn raw text into structured meaning.
// Entity recognition, sentiment, gematria metrics, a "key token", and the
// live "thinking" trace. Ported faithfully from the original engine.
import { PEOPLE, GLOSSARY, TOPICS, POS, NEG, REL, FOOD, SWEAR, STOPWORDS } from "../data/knowledge.js";
import { ordSum, esc } from "../util.js";

export const TOPIC_LABELS = {
  animal: "BULLS & BEARS", place: "GLOBAL SETTLEMENT", time: "A MATTER OF TIME",
  work: "THE WAY OUT", tech: "MACHINE TO MACHINE", weather: "CLIMATE: BULLISH",
  body: "VITALS ALIGNED", pop: "THE SAME STORY", music: "IN THE KEY OF 589",
  sport: "FINAL SCORE", school: "SHOW YOUR WORK", travel: "DESTINATION 589",
  money: "THE SAME LEDGER", space: "COSMIC SCALE"
};

export function isStop(w) { return STOPWORDS.indexOf(w) >= 0; }

export function metrics(text) {
  var G = 0, L = 0, D = 0, V = 0, C = 0, N = 0, vw = "aeiou";
  for (var i = 0; i < text.length; i++) {
    var c = text.charCodeAt(i);
    if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) {
      G += (c | 32) - 96; L++; N++;
      if (vw.indexOf(String.fromCharCode(c | 32)) >= 0) V++; else C++;
    } else if (c >= 48 && c <= 57) { G += (c - 48); D++; N++; }
  }
  var W = (text.trim().match(/\S+/g) || []).length;
  return { G: G || 1, L: L, D: D, V: V, C: C, N: N || 1, W: W || 1 };
}

// shared detection: used by the reasoner, the persona, and the thinking trace
export function detect(text) {
  var low = text.toLowerCase();
  var tokens = (low.match(/[a-z0-9']+/g) || []);
  var m = metrics(text);
  var people = [], gloss = [], topics = [];
  for (var i = 0; i < PEOPLE.length; i++) if (PEOPLE[i].re.test(text)) people.push(PEOPLE[i]);
  for (var j = 0; j < GLOSSARY.length; j++) if (GLOSSARY[j].re.test(text)) gloss.push(GLOSSARY[j].g);
  for (var ti = 0; ti < TOPICS.length; ti++) if (TOPICS[ti].re.test(text)) topics.push(TOPICS[ti]);
  var has589 = /589/.test(text);
  var pos = 0, neg = 0, rel = false, food = false, negWord = "", posWord = "";
  for (var k = 0; k < tokens.length; k++) {
    var t = tokens[k];
    if (POS.indexOf(t) >= 0) { pos++; if (!posWord) posWord = t; }
    if (NEG.indexOf(t) >= 0) { neg++; if (!negWord) negWord = t; }
    if (REL.indexOf(t) >= 0) rel = true;
    if (FOOD.indexOf(t) >= 0) food = true;
  }
  var swears = SWEAR.test(text);
  var trimmed = text.trim();
  var isQ = /\?\s*$/.test(trimmed) ||
    /^(?:who|what|when|where|why|how|which|whose|whom)\b/i.test(trimmed);
  var emoji = "";
  try { emoji = (text.match(/\p{Extended_Pictographic}/u) || [])[0] || ""; } catch (e) { emoji = ""; }
  var key = "";
  for (var x = 0; x < tokens.length; x++) {
    var w = tokens[x];
    if (/[a-z]/.test(w) && !isStop(w) && w.length > key.length) key = w;
  }
  if (!key) key = tokens[0] || "that";
  return {
    tokens: tokens, m: m, people: people, gloss: gloss, topics: topics, has589: has589,
    pos: pos, neg: neg, rel: rel, food: food, negWord: negWord, posWord: posWord,
    swears: swears, isQ: isQ, emoji: emoji, key: key
  };
}

// the live "thinking" trace shown while he calculates
export function analysisSteps(text) {
  var d = detect(text);
  var steps = [
    "initializing gematria engine v5.8.9 ...",
    "stripping whitespace, ego, and FUD ..."
  ];
  if (d.people.length) steps.push("entity recognized: " + esc(d.people.slice(0, 3).map(function (p) { return p.name; }).join(", ")) + " ...");
  if (d.gloss.length) steps.push("lexicon match: " + d.gloss.length + " known term" + (d.gloss.length === 1 ? "" : "s") + " ...");
  if (d.topics.length) steps.push("topic vector: " + esc(d.topics.slice(0, 3).map(function (t) { return t.cat; }).join(", ")) + " ...");
  var tone = d.has589 ? "self-aware" : (d.neg > d.pos ? "heavy" : (d.pos ? "bullish" : "neutral"));
  steps.push("sentiment read: " + tone + " ...");
  steps.push("key token “" + esc(d.key) + "” → ordinal " + ordSum(d.key) + " ...");
  steps.push("applying the Ripple Constant (× 1.618) ...");
  steps.push("removing one number we didn't like ...");
  steps.push("cross-referencing against 47,000 ledgers ...");
  steps.push("pattern locked. it is not a coincidence.");
  return steps;
}
