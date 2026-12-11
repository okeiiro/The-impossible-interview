/* SCENES: merge every scene file here.
   Every scene has:
     type:        "menu" | "name" | "map" | "quiz" | "text" | "end"   (add your own in engine/Scene.jsx)
     background:  key of BACKGROUNDS (data/backgrounds.jsx)
     characters:  optional array of { id, x, y, w, h } from CHARACTERS
   Per type:
     menu: title, text, choices or buttons: [{ text, next }], loader: true (first menu: loading bar before the buttons)
     map:  prompt, hotspots: [{ label, arrow, showLabel, x, y, w, h, next }]   (x/y/w/h in %)
     quiz: question, choices: [{ text, next, effects: { points } }]
     phone: (map / quiz / text scenes) what Chris the chatbot says, see data/phone.js
     text: question, placeholder, answers: [{ match, next, effects }], fallback: { next, effects }, extra: [{ text, next }] (extra buttons)
     end:  title, text (string or function of stats), buttons
   "next" is another scene id, OR a function (stats) => sceneId for branching. */
import { menuScenes } from "./menu";       // start menu, job offer, room, map, street
import { officeScenes } from "./office";   // building door + the interview questions
import { endingScenes } from "./endings";  // every ending

// All the scenes in one object: { sceneId: sceneData }
export const SCENES = {
  ...menuScenes,
  ...officeScenes,
  ...endingScenes,
};
