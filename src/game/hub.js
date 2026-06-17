// hub.js — the games cartridge: pick a game. 589 Hunt is live; Ledger Miner and
// Read the Riddle are staged (their art is in assets/game/ already).
import { createCartridge } from "./cartridge.js";

let cart = null;
const GAMES = [
  { id: "hunt",   name: "589 Hunt",        desc: "the board fills with numbers — find 5·8·9 in order, beat the clock, climb the global board.", glyph: "589", playable: true },
  { id: "miner",  name: "Ledger Miner",    desc: "tap to close ledgers, earn drops, unlock the lore.", img: "assets/game/ledger-block.png", playable: false },
  { id: "riddle", name: "Read the Riddle", desc: "find the hidden symbols before the timer. the bear grades your prophecy.", img: "assets/game/riddle-tile.png", playable: false }
];

export function openHub({ speak, launch }) {
  if (!cart) cart = createCartridge("CODED · GAMES");
  cart.setTitle("CODED · GAMES"); cart.setHud(""); cart.body.innerHTML = "";

  const hub = document.createElement("div"); hub.className = "hub";
  GAMES.forEach((g) => {
    const card = document.createElement("button");
    card.className = "hub-card" + (g.playable ? "" : " soon");
    const media = g.img ? "<img src='" + g.img + "' alt=''>" : "<span class='hub-glyph'>589</span>";
    card.innerHTML = media + "<span><span class='hub-name'>" + g.name + "</span><span class='hub-desc'>" + g.desc + "</span></span>";
    card.addEventListener("click", () => {
      if (!g.playable) { speak("that one's still in the workshop. 589 hunt's ready, though."); return; }
      cart.close(); launch(g.id);
    });
    hub.appendChild(card);
  });
  cart.body.appendChild(hub);
  cart.open();
}
