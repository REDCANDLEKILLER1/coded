// persona.js — BG123's voice. He matches knowledge, runs the adventure, and
// falls back to his cryptic register. New here vs. the original: every line can
// be colored by MOOD, threaded against MEMORY, and de-duplicated by an
// anti-repeat picker so short banks never feel like a loop.
import { DIALOGUE } from "../data/dialogue.js";
import { BG_KB } from "../data/knowledge.js";
import { BG_ADV, BG_ADV_TRIGGER, BG_ADV_EXIT } from "../data/adventure.js";
import { detect } from "./perception.js";
import { mood } from "./mood.js";
import { memory } from "./memory.js";
import { pick, makePicker } from "../util.js";

const repick = makePicker({});                 // anti-repeat history, per bank key
const adv = { on: false, i: 0 };

// ---- knowledge match (first regex wins = priority) ----
function bgKnow(text) {
  for (var i = 0; i < BG_KB.length; i++) if (BG_KB[i][0].test(text)) return pick(BG_KB[i][1]);
  return null;
}

// ---- fallback voice: cryptic, lowercase, every road leads to 589 ----
function bgReply(text) {
  var d = detect(text), bits = [];
  if (d.people.length) {
    var p = d.people[0];
    bits.push(p.villain
      ? "you named " + p.name + ". i drew them too — small, in the corner, fading. the center was always 589."
      : "you see " + p.name + " in it. good eye. i hid them in plain ink. it still points to 589.");
  }
  if (d.has589) bits.push(pick(["you said it out loud. 589. you weren't supposed to.", "589. the puzzle just solved you back."]));
  if (d.gloss.length) bits.push(pick(["you speak the dialect. then you already know the next clue is 589.", "i won't insult you with basics. the number is 589."]));
  if (d.food) bits.push(pick(["eat first, decode later. a holder running on empty sells the bottom every time.", "good. food's bullish. the chart can wait, the stomach can't."]));
  if (d.rel) bits.push(pick(["people aren't trades. you can't average down on someone who already left.", "the one ledger that never quite reconciles. let it close."]));
  if (d.neg && !bits.length) bits.push(pick(["i hear the weight in that. zoom out — most of it never settles.", "heavy one. put it down for a second. the block still closes whether you carry it or not."]));
  if (d.pos && !bits.length) bits.push(pick(["bullish energy. i can feel it from here. let it ride.", "green across the board. enjoy the candle before the next one."]));
  if (d.isQ && !bits.length) bits.push(pick([
    "a question is a clue lying face-down. turn it over: 589.",
    "i don't always answer. sometimes i just confirm. ask me about the people, the lawsuit, the puzzle, or the number and i'll go deeper.",
    "good question. i know the puzzle, the ledger, the cast, and a number that won't quit. point me at one of those and i'll tell you something real."
  ]));
  if (!bits.length) bits.push(pick([
    "look again. tick… tick… 589.",
    "there's a pattern under that. there always is. it reads 589.",
    "i drew this in 2017. you're early. or late. either way — 589.",
    "123. 321. you say them like they're apart. they fold. → 589.",
    "the next clue was never hidden. it was just large. 589.",
    "say more, or ask me straight — who's schwartz, why 589, was the lawsuit real. i go deep if you let me.",
    "everything in here has an ordinal and a backstory. give me a name or a question and i'll prove it."
  ]));
  return (Math.random() < 0.4 ? "tick… tick… " : "") + bits.slice(0, 2).join(" ");
}

// ---- a memory callback, occasionally, to feel like he's tracking the chat ----
function threadCallback(d) {
  if (Math.random() > 0.32) return "";
  if (d.people.length && memory.seenEntity(d.people[0].name)) {
    return pick([
      "you keep circling back to " + d.people[0].name + ". ",
      "that's twice you've put " + d.people[0].name + " in front of me. ",
      ""
    ]);
  }
  if (memory.working.lastTopic && d.topics.length && d.topics[0].cat === memory.working.lastTopic) {
    return pick(["still on this thread, i see. ", "we were just here. ", ""]);
  }
  return "";
}

// ---- mood coloring: sometimes append a short mood interjection ----
function moodColor(line) {
  var m = mood.current();
  if (m === "neutral" || Math.random() > 0.28) return line;
  var bank = DIALOGUE.moodLines[m];
  if (!bank || !bank.length) return line;
  return line + " " + repick(bank, "mood_" + m);
}

// ---- adventure (guided story) ----
function advNext() {
  var beat = BG_ADV[adv.i];
  adv.i++;
  if (adv.i >= BG_ADV.length) adv.on = false;
  return beat;
}

// ---- the single entry the chat box uses ----
export function answer(text) {
  if (adv.on) {
    if (BG_ADV_EXIT.test(text)) { adv.on = false; return "we step back out of the puzzle. the number waits where you left it. 589."; }
    return advNext();
  }
  if (BG_ADV_TRIGGER.test(text)) { adv.on = true; adv.i = 0; return advNext(); }
  var d = detect(text);
  var known = bgKnow(text);
  if (known) return moodColor(threadCallback(d) + known);
  return moodColor(threadCallback(d) + bgReply(text));
}
export function inAdventure() { return adv.on; }

// ---- decode patter (the performance) ----
export function patter(kind) {
  var bank = DIALOGUE.patter[kind];
  return bank ? repick(bank, "patter_" + kind) : "";
}

// ---- "what i see" reaction at the start of a decode ----
export function read(text) {
  var d = detect(text);
  if (d.people.length) { var p = d.people[0]; return p.villain
    ? "you put " + p.name + " in here. bold. that saga always ends the same way."
    : "i see " + p.name + " in this. good eye — they're part of the pattern."; }
  if (d.has589) return "you already wrote 589. you're not even hiding it.";
  if (d.gloss.length) return "you speak the dialect. then you know where this lands.";
  if (d.isQ) return "a question. cute. questions are clues lying face-down.";
  if (d.swears) return "strong words. the ledger's heard worse. noted.";
  if (d.neg) return "there's weight in this one. let me put it on the scale.";
  if (d.pos) return "bullish energy. i can feel it from here.";
  return pick(["there's a pattern under this. there always is.",
    "every word in here has an ordinal. let me total them.",
    "nothing in here is random. let me prove it."]);
}

// ---- context-aware idle chatter ----
export function idleLine() {
  var idle = DIALOGUE.idle, pool = idle.base.slice();
  var hr = new Date().getHours();
  if (hr >= 23 || hr < 5) pool = pool.concat(idle.night);
  else if (hr < 11) pool = pool.concat(idle.morning);
  pool = pool.concat(memory.decodes === 0 ? idle.nudge : idle.post);
  return repick(pool, "idle");
}

// ---- the greeting (memory-aware) ----
export function greeting() {
  return memory.greeting() || pick([
    "tick… tick… you found the terminal. drop a word in up top, or tap my head and ask me anything — the puzzle, the people, the lawsuit, the number.",
    "i do the decoding around here. tap my head to ask me direct — who's schwartz, why 589, was the lawsuit real — or say 'adventure' and i'll walk you through the whole legend.",
    "i've been waiting since 2017. tap my head, ask me a question, or just say 'adventure.' it ends on 589 either way."
  ]);
}
