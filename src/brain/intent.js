// intent.js — a light classifier so the brain can route a turn and update mood.
// Not a replacement for the knowledge base (persona still does the deep matching);
// this is the fast "what does the user want from me" read.

const RULES = [
  ["adventure", /\b(?:adventure(?: mode)?|take me deeper|the legend|tell me (?:a |the )?(?:story|legend)|deep ?dive|walk me through|begin the puzzle|initiate)\b/i],
  ["exit",      /^\s*(?:stop|exit|quit|leave|enough|done|nevermind|never mind|cancel)\s*$/i],
  ["greet",     /^\s*(?:hi+|hey+|hello+|yo+|sup|howdy|hiya|greetings|wassup|gm|gn|good (?:morning|night))\b/i],
  ["love",      /\bi love you\b|\bdo you love me\b|\bmarry me\b/i],
  ["thanks",    /\b(?:thanks|thank you|ty|appreciate|cheers)\b/i],
  ["insult",    /\b(?:you (?:suck|stink|are (?:dumb|stupid|useless|fake))|shut up|stupid bear|fraud|scam|fake)\b/i],
  ["price",     /\b(?:price|moon|lambo|when.*rich|make me rich|how high|target|prediction|should i (?:buy|sell|hold)|to the moon|wen)\b/i],
  ["meta",      /\b(?:are you (?:real|ai|a bot|alive|sentient|conscious)|forer|apophenia|is this (?:real|a (?:joke|scam))|how (?:do|does) (?:you|this) work)\b/i],
  ["lore",      /\b(?:589|puzzle|riddle|escrow|lawsuit|sec|genesis|32570|schwartz|garlinghouse|britto|two.?headed|castle|standard|xrp|ledger)\b/i],
  ["identity",  /\bwho (?:are|r) (?:you|u)\b|\bwhat are you\b|\byour name\b|\bare you (?:david )?schwartz\b/i],
  ["help",      /\b(?:help|what can (?:you|i)|what do you know|options|commands|what should i ask)\b/i]
];

export function classify(text) {
  for (const [name, re] of RULES) if (re.test(text)) return name;
  if (/\?\s*$/.test(text.trim())) return "question";
  return "smalltalk";
}

// intent → mood event (some intents move his affect)
export function moodEvent(intent) {
  const map = {
    greet: "greet", love: "love", thanks: "thanks", insult: "insult",
    meta: "meta", lore: "lore", price: "cagey", question: "question",
    adventure: "lore", identity: "cagey"
  };
  return map[intent] || null;
}
