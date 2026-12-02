import { matches } from "../../engine/matches";

// Names that unlock the secret ending right after being typed.
// Accepts the same rules as `matches`: "text", ["a", "b"], /regex/, or a function.
const SECRET_NAMES = ["alice"];

export const menuScenes = {
  // ---------- MAIN MENU ----------
  menu: {
    type: "menu",
    background: "menu",
    title: "My Quiz Game",
    buttons: [{ text: "Start", next: "menu2" }],
  },

  // ---------- NAME SCENE (text + input field) ----------
  // The typed name is saved in stats.playerName. `next` is a function, so it
  // can send the player to the secret ending or to the map depending on the name.
  menu2: {
    type: "name",
    background: "menu",
    text:
      "Good morning. It is a beautiful day to seize a wonderful corporate opportunity. " +
      "After 1248 different applications, you were finally greeted with a different type of " +
      "automatically generated email. One that only the lucky CVs with the correct key words " +
      "the AI algorithms deemed worthy were allowed to receive. You must get up and get ready " +
      "to finally meet a human flesh entity. Please enter your name:",
    placeholder: "Your name...",
    next: (stats) => (matches(SECRET_NAMES, stats.playerName) ? "secret_scene" : "map1"),
  },

  // ---------- CLICKABLE MAP SCENE (no answer options, click a spot to move on) ----------
  map1: {
    type: "map",
    background: "map",
    prompt: "You can still change your mind.",
    hotspots: [
      { label: "Office", x: 10, y: 40, w: 25, h: 30, next: "q1" },
      { label: "Escape", x: 60, y: 40, w: 25, h: 30, next: "q1" },
    ],
  },
};