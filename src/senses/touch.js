// touch.js — BG feels taps. Wire a poke handler onto his avatar.
export function initTouch(el, onPoke) {
  if (!el) return;
  let down = 0;
  el.addEventListener("pointerdown", () => { down = Date.now(); });
  el.addEventListener("pointerup", () => {
    if (Date.now() - down < 500 && onPoke) onPoke();
  });
}
