// dom.js — single source of element references. Modules import { els }.
// The module script is deferred, so the DOM exists by the time this runs.
const $ = (id) => document.getElementById(id);

export const els = {
  matrix: $("matrix"),
  splash: $("splash"), startBtn: $("startBtn"), startActivate: $("startActivate"),
  orbMedia: $("orbMedia"), splashSpeech: $("splashSpeech"),
  bar: $("bar"),
  input: $("input"), decodeBtn: $("decodeBtn"),
  imageBtn: $("imageBtn"), randomBtn: $("randomBtn"), dailyBtn: $("dailyBtn"), gamesBtn: $("gamesBtn"),
  audioBtn: $("audioBtn"), micBtn: $("micBtn"), clearBtn: $("clearBtn"), imgInput: $("imgInput"),
  lenses: $("lenses"),
  hint: $("hint"), terminal: $("terminal"),
  result: $("result"), resultNumber: $("resultNumber"), resultNumberLabel: $("resultNumberLabel"),
  interpretation: $("interpretation"), confBadge: $("confBadge"), proof: $("proof"),
  copyBtn: $("copyBtn"), cardBtn: $("cardBtn"), linkBtn: $("linkBtn"), againBtn: $("againBtn"),
  calc: $("calc"), calcTitle: $("calcTitle"), calcReadout: $("calcReadout"),
  calcRows: $("calcRows"), calcBarFill: $("calcBarFill"),
  preview: $("preview"), previewImg: $("previewImg"),
  scanner: $("scanner"), captureFlash: $("captureFlash"),
  toast: $("toast"), console: document.querySelector(".console"),
  // BG host
  bgPod: $("bgPod"), bgBubble: $("bgBubble"), bgHeadWin: $("bgHeadWin"),
  bgAvatar: $("bgAvatar"), bgStatus: $("bgStatus"), bgAsk: $("bgAsk"),
  bgInput: $("bgInput"), bgSend: $("bgSend")
};

export const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

let toastTimer = null;
export function toast(msg) {
  const t = els.toast; if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1700);
}
