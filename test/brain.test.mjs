// Headless smoke test for the CODED brain. No DOM required.
import * as brain from "../src/brain/brain.js";
import { certificate, setLens, CIPHERS } from "../src/brain/certificate.js";

let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) { pass++; } else { fail++; console.log("  ✗ " + msg); } }

const inputs = [
  "Bitcoin", "my name is Dave", "is XRP gonna hit 589?", "who is David Schwartz?",
  "my grocery list", "i love you", "the lawsuit", "589", "🚀 to the moon",
  "my ex never texted back", "adventure", "what is the escrow?", "X-Men", "hello"
];

// 1) chat never throws and always returns a non-empty string
console.log("chat():");
for (const t of inputs) {
  try { const r = brain.chat(t); ok(typeof r === "string" && r.length > 0, "empty reply for: " + t); }
  catch (e) { fail++; console.log("  ✗ threw on '" + t + "': " + e.message); }
}

// 2) decode produces a certificate that confirms 589, under EVERY lens
console.log("decode() + certificate across lenses:");
for (let L = 0; L < CIPHERS.length; L++) {
  setLens(L);
  for (const t of inputs) {
    const r = brain.decode(t);
    ok(/= 589\s+✔ CONFIRMED/.test(r.cert), CIPHERS[L].name + " did not confirm 589 for: " + t);
    ok(typeof r.R.plain === "string" && r.R.plain.length > 0, "empty reason for: " + t);
  }
}
setLens(0);

// 3) brain surface
console.log("surface:");
ok(typeof brain.idle() === "string" && brain.idle().length, "idle() empty");
ok(typeof brain.greeting() === "string" && brain.greeting().length, "greeting() empty");
ok(["calm","sly","proud","thinking","spooked","talking"].includes(brain.expression()), "bad expression: " + brain.expression());
ok(typeof brain.patter("open") === "string", "patter(open) bad");
ok(typeof brain.patter("reveal") === "string", "patter(reveal) bad");

// 4) wallet-seed refusal
console.log("seed refusal:");
ok(brain.looksLikeSecret("sn259rEFXrQrWyx3Q7XneWcwV6dfL") === true, "missed XRPL seed");
ok(brain.looksLikeSecret("Bitcoin") === false, "false-positive on a normal word");
ok(typeof brain.refusalLine() === "string", "refusalLine bad");

// 5) memory threading: name is learned
console.log("memory:");
ok(brain.memory.decodes > 0, "memory did not count decodes");

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
