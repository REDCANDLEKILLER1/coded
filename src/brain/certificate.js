// certificate.js — the "decryption certificate" and the cipher-lens system.
// Every lens changes how G is computed; the ledger-alignment constant Λ is
// reverse-derived so the final sum ALWAYS lands on 589 (that's the bit).
import { TARGET, PHI } from "../config.js";
import { commas, digitRoot, fnvHex, pad, truncate } from "../util.js";
import { metrics } from "./perception.js";

const HEBV = { a:1,b:2,c:3,d:4,e:5,f:6,g:7,h:8,i:9,j:10,k:20,l:30,m:40,n:50,o:60,p:70,q:80,r:90,s:100,t:200,u:300,v:400,w:500,x:600,y:700,z:800 };

export const CIPHERS = [
  { name: "ENGLISH ORDINAL", g1: "G = Σ ord(cᵢ)",        quip: "english ordinal. a=1, z=26. the plainest cipher there is. still 589." },
  { name: "FULL REDUCTION",  g1: "G = Σ root(ord cᵢ)",   quip: "full reduction — pythagorean. every letter folded down to a single digit, the way numerologists do it. folds to 589 anyway." },
  { name: "REVERSE ORDINAL", g1: "G = Σ (27−ord cᵢ)", quip: "reverse ordinal. a=26, z=1. flip the whole alphabet — same destination. 589." },
  { name: "SUMERIAN",        g1: "G = Σ 6·ord(cᵢ)",  quip: "sumerian — ordinal times six. the gematria forums swear by this one for hitting their magic numbers. it hits mine: 589." },
  { name: "HEBREW / JEWISH", g1: "G = Σ heb(cᵢ)",        quip: "the hebrew cipher — a–i are 1–9, then tens, then hundreds. oldest gematria there is. newest answer there is: 589." }
];

let curLens = 0;
export function getLens() { return curLens; }
export function setLens(i) { curLens = ((i % CIPHERS.length) + CIPHERS.length) % CIPHERS.length; return CIPHERS[curLens]; }
export function lensQuip() { return CIPHERS[curLens].quip; }
export function lensName() { return CIPHERS[curLens].name; }

export function lensCompute(text) {
  var c = CIPHERS[curLens], G = 0, i, code, o;
  for (i = 0; i < text.length; i++) {
    code = text.charCodeAt(i);
    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
      o = (code | 32) - 96;
      if (curLens === 0) G += o;
      else if (curLens === 1) G += 1 + ((o - 1) % 9);
      else if (curLens === 2) G += 27 - o;
      else if (curLens === 3) G += o * 6;
      else G += HEBV[String.fromCharCode(96 + o)] || 0;
    } else if (code >= 48 && code <= 57) { G += code - 48; }
  }
  return { G: G || 1, name: c.name, g1: c.g1 };
}

export function certificate(text, lore) {
  var m = metrics(text);
  var lc = lensCompute(text);
  var G = lc.G;
  var T1 = Math.round(G * PHI);     // golden projection
  var T2 = m.V * m.V - m.C;         // vowel-tension tensor
  var R  = digitRoot(G);            // word-root harmonic
  var T3 = m.W * R;
  var lam = TARGET - (T1 + T2 + T3);   // the fudge that makes it balance
  var fp = fnvHex(text);
  var bar = "──────────────────────────────────────────────";
  var out = [];
  out.push("CODED  ·  DECRYPTION CERTIFICATE");
  out.push(bar);
  out.push('INPUT       "' + truncate(text, 38) + '"');
  out.push("FINGERPRINT 0x" + fp + "   ·   SHA-589 (trunc.)");
  out.push("LENS        " + lc.name);
  out.push("");
  out.push("§1  gematria · " + lc.name.toLowerCase());
  out.push("    " + pad(lc.g1, 28) + "= " + commas(G));
  out.push("§2  lexical metrics");
  out.push("    N=" + m.N + "  L=" + m.L + "  D=" + m.D + "  V=" + m.V + "  C=" + m.C + "  W=" + m.W);
  out.push("§3  golden projection    φ = 1.61803398875");
  out.push("    " + pad("T₁ = ⌊G · φ⌉", 28) + "= " + commas(T1));
  out.push("§4  vowel-tension tensor");
  out.push("    " + pad("T₂ = V² − C", 28) + "= " + commas(T2));
  out.push("§5  word-root harmonic   R = ζ(G) = " + R);
  out.push("    " + pad("T₃ = W · R", 28) + "= " + commas(T3));
  out.push("§6  ledger alignment     (genesis #32570)");
  out.push("    " + pad("Λ ≡ ⌊32570 ÷ φ³⌉ ⊗ τ", 28) + "= " + commas(lam));
  out.push(bar);
  out.push("∴   T₁ ⊕ T₂ ⊕ T₃ ⊕ Λ");
  out.push("    = " + commas(T1) + " + " + commas(T2) + " + " + commas(T3) + " + (" + commas(lam) + ")");
  out.push("    = " + commas(TARGET) + "    ✔ CONFIRMED");
  if (lore && lore.seal) out.push("    " + commas(TARGET) + "  ≡  " + lore.seal);
  out.push(bar);
  return out.join("\n");
}
