// memory.js — the brain's memory. Three layers:
//   long-term  : persisted across visits (name, streak, decode count, last input)
//   episodic   : this session's history (recent inputs, entities, topics)
//   working    : the last thing talked about, for conversational threading
// Degrades gracefully when localStorage is unavailable (e.g. Node tests).

const KEY = "coded_mem_v2";

function store() {
  try { if (typeof localStorage !== "undefined") return localStorage; } catch (e) {}
  return null; // node / blocked storage → memory-only
}
function load() {
  const s = store();
  if (!s) return {};
  try { return JSON.parse(s.getItem(KEY)) || {}; } catch (e) { return {}; }
}

function dayStr(d) { d = d || new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

class Memory {
  constructor() {
    this.long = load();                 // persisted
    this.session = {                    // episodic (this visit)
      inputs: [], entities: [], topics: [], intents: []
    };
    this.working = { lastEntity: null, lastTopic: null, lastIntent: null };
    this._visit();
  }
  save() { const s = store(); if (!s) return; try { s.setItem(KEY, JSON.stringify(this.long)); } catch (e) {} }

  _visit() {
    const t = dayStr();
    if (this.long.lastDay !== t) {
      const ys = dayStr(new Date(Date.now() - 86400000));
      this.long.streak = (this.long.lastDay === ys) ? ((this.long.streak || 1) + 1) : 1;
      this.long.lastDay = t;
      this.save();
    }
  }

  get decodes() { return this.long.decodes || 0; }
  get streak()  { return this.long.streak || 1; }
  get name()    { return this.long.name || null; }
  get returning() { return this.decodes > 0; }

  // record a real decode (never a seed)
  onDecode(text, d) {
    this.long.decodes = (this.long.decodes || 0) + 1;
    this.long.last = String(text).replace(/\s+/g, " ").slice(0, 48);
    const nm = text.match(/\b(?:my name is|i am|i'?m|call me)\s+([a-z][a-z'’-]{1,18})/i);
    if (nm) this.long.name = nm[1].charAt(0).toUpperCase() + nm[1].slice(1);
    this._note(text, d, "decode");
    this.save();
  }
  // record any chat turn
  onChat(text, d, intent) { this._note(text, d, intent); }

  _note(text, d, intent) {
    this.session.inputs.push(String(text).slice(0, 80));
    if (this.session.inputs.length > 30) this.session.inputs.shift();
    if (d) {
      if (d.people && d.people.length) {
        const e = d.people[0].name;
        this.working.lastEntity = e;
        this.session.entities.push(e);
      } else if (d.key) {
        this.working.lastEntity = d.key;
      }
      if (d.topics && d.topics.length) { this.working.lastTopic = d.topics[0].cat; this.session.topics.push(d.topics[0].cat); }
    }
    if (intent) { this.working.lastIntent = intent; this.session.intents.push(intent); }
  }

  // have we discussed this entity before, this session?
  seenEntity(name) {
    if (!name) return false;
    return this.session.entities.filter(function (e) { return e === name; }).length > 1;
  }
  // the persisted greeting line, or null on a first-ever visit
  greeting() {
    if (!this.returning) return null;
    const bits = [];
    bits.push(this.name ? ("back again, " + this.name + ".") : "you again.");
    if (this.long.last) bits.push("last time you fed me “" + this.long.last + "”.");
    if (this.streak > 1) bits.push("day " + this.streak + " in a row — the ledger keeps count even when you don't.");
    else if (this.decodes > 8) bits.push("that's " + this.decodes + " decodes between us now. all of them ended the same.");
    bits.push("still 589. go on.");
    return bits.join(" ");
  }
}

export const memory = new Memory();
export { dayStr };
