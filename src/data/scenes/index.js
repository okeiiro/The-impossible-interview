/* SCENES: merge every scene file here.
   Every scene has:
     type:        "menu" | "name" | "map" | "quiz" | "text" | "end"   (add your own in engine/Scene.jsx)
     background:  key of BACKGROUNDS
     characters:  optional array of { id, x, y, w, h } from CHARACTERS
   Per type:
     menu: title, buttons: [{ text, next }]
     map:  prompt, hotspots: [{ label, x, y, w, h, next }]   (x/y/w/h in %)
     quiz: question, choices: [{ text, next, effects: { points: 0-3 } }]
     phone: (map / quiz / text scenes) what Chris the chatbot says, see data/phone.js
     text: question, placeholder, answers: [{ match, next, effects }], fallback: { next, effects }, extra: [{ text, next }] (extra buttons)
     end:  title, text (string or function of stats), buttons
   "next" is another scene id, OR a function (stats) => sceneId for branching. */
import { menuScenes } from "./menu";
import { officeScenes } from "./office";
import { endingScenes } from "./endings";

export const SCENES = {
  ...menuScenes,
  ...officeScenes,
  ...endingScenes,
};
