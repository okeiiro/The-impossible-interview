import { endingByPoints } from "../routing";

export const officeScenes = {
  // ---------- QUIZ SCENE ----------
  q1: {
    type: "quiz",
    background: "office",
    characters: [{ id: "Interviewer" }],
       question: (stats) => `Hello, ${stats.playerName}. Welcome`,
    choices: [
      { text: "A) Hello Mrs.Sanzame *reach out to shake her hand*",              next: "q3", effects: { affection: 2 } },
      { text: "B) ...",                 next: "q3", effects: { affection: 0 } },
      { text: "C) Let’s cut the chase. I’m here to sign the contract.",       next: "q3", effects: { affection: 0 } },
    ],
  },


    q3: {
    type: "quiz",
    background: "office",
    characters: [{ id: "Interviewer" }],
       question: "Tell me more about yourself",
    choices: [
      { text: "A) My father is named Mr .....",  next: "secret_scene", effects: { affection: 100 } },
      { text: "B) Uhh…. I am a freshly graduated computer science student looking for a job after my masters.I have done 4 different internships as you can see. I am highly motivated to start out at a junior developer at  your wonderful company. ",                 next: "q4", effects: { affection: 1 } },
      { text: "C) I am a hard working individual who loves a challenge and wants to start working as soon as possible",       next: "q4", effects: { affection: 1 } },
    ],
  },
   q4: {
    type: "quiz",
    background: "office",
    characters: [{ id: "Interviewer" }],
       question: "Alright... and why do you want to work here?",
    choices: [
      { text: "A)  good salary and building experience so I can climb the corporate ladder",              next: "q5", effects: { affection: -2 } },
      { text: "B) I would love to expand my horizons in a new office. I am straight out of masters and would love a job in your wonderful company. I was stoked at the fact I even managed to get this opportunity and I am simply here to seize it.",                 next: "q5", effects: { affection: 2 } },
      { text: "C) I just really need a job man. I am fit for the job and didn’t want to do a doctorate and prolong unemployment. ",       next: "q5", effects: { affection: -2 } },
    ],
  }, 

  q5: {
    type: "quiz",
    background: "office",
    characters: [{ id: "Interviewer" }],
       question: "Where do you see yourself in 5 years?",
    choices: [
      { text: "A) I hope to be growing in my role and come out the top with profound knowledge ",              next: "q6", effects: { affection: 2 } },
      { text: "B) I hope to climb the corporate ladder and become a millionaire",                 next: "q6", effects: { affection: 0 } },
      { text: "C) Working here I hope *winks*",       next: "q6", effects: { affection: 1 } },
    ],
  },

    q6: {
    type: "quiz",
    background: "office",
    characters: [{ id: "Interviewer" }],
       question: "What are your strengths?",
    choices: [
      { text: "A) My greatest strength is my lack of weakness",  next: "q7", effects: { affection: 2 } },
      { text: "B) These guns baby  MWAH MWAH *kisses biceps",    next: "q7", effects: { affection: 0 } },
      { text: "C) I am really good at working in teams and also " +
        "maintaining a focus in my work. I am very careful and"+
        " meticulous in my work as I take great pride in my results.", next: "q7", effects: { affection: 1 } },
    ],
  },

      q7: {
    type: "quiz",
    background: "office",
    characters: [{ id: "Interviewer" }],
       question: (stats) => `Hello, ${stats.playerName}. Welcome`,
    choices: [
      { text: "A) Hello Mrs.Soulisse *reach out to shake her hand*",              next: "q8", effects: { affection: 2 } },
      { text: "B) ...",                 next: "q8", effects: { affection: 0 } },
      { text: "C) Good morning.",       next: "q8", effects: { affection: 1 } },
    ],
  },
  // ---------- TYPED-ANSWER SCENE ----------
  // The player types; the first entry in `answers` whose `match` fits is used.
  // If nothing fits, `fallback` is used. Both work like a normal choice
  // (`next` can be an id or a function, `effects` change the points).
  q8: {
    type: "text",
    background: "office",
    characters: [{ id: "interviewer" }],
    question: "She asks: \"What's your name?\"",
    placeholder: "Type a name...",
    answers: [
      { match: ["red", "pink"], next: endingByPoints, effects: { affection: 2 } },
      { match: /blue|green/,    next: endingByPoints, effects: { affection: 1 } },
      { match: "my dad works here",        next: "secret_scene" }, // jump to a special scene
    ],
    fallback: { next: endingByPoints, effects: { affection: 0 } },
  },
};
