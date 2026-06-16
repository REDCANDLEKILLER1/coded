// mood.js — affect. BG has a mood that drifts with what happens, and it colors
// both his word choice (persona pulls mood lines) and his face (avatar picks an
// expression). Moods decay back toward neutral over time, so he feels alive.
//
// moods: neutral · amused · smug · cagey · spooked · warm

const DECAY_MS = 45000; // a mood fades toward neutral after ~45s of nothing

const EXPRESSION = {        // mood → avatar expression key (matches the 6-sheet art)
  neutral: "calm",
  amused:  "sly",
  smug:    "proud",
  cagey:   "thinking",
  spooked: "spooked",
  warm:    "proud"
};

// what each event does to the mood
const EVENTS = {
  decode:   "smug",
  fumble:   "amused",
  anomaly:  "spooked",
  question: "cagey",
  lore:     "cagey",
  praise:   "warm",
  love:     "warm",
  thanks:   "warm",
  meta:     "amused",
  seed:     "cagey",
  greet:    "warm",
  insult:   "amused"
};

class Mood {
  constructor() { this.state = "neutral"; this.since = Date.now(); this.intensity = 0; }

  current() {
    if (this.state !== "neutral" && Date.now() - this.since > DECAY_MS) {
      this.state = "neutral"; this.intensity = 0;
    }
    return this.state;
  }
  expression() { return EXPRESSION[this.current()] || "calm"; }

  // nudge the mood from a named event
  shift(event) {
    const next = EVENTS[event];
    if (!next) return this.state;
    if (next === this.state) this.intensity = Math.min(3, this.intensity + 1);
    else { this.state = next; this.intensity = 1; }
    this.since = Date.now();
    return this.state;
  }
  // a talking-state expression for while the bubble types (mouth moving)
  talkingExpression() { return "talking"; }
}

export const mood = new Mood();
