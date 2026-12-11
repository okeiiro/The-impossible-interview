// MENU SCENES: the start menu, the job offer, the bedroom, the map and the street.
// (the building door and the interview itself are in office.js)
import { matches } from "../../engine/matches";   // typed-answer rules (used for the secret name)
import { PHONE } from "../phone";                   // Chris the chatbot's lines

// Names that unlock the secret ending right after being typed.
// Accepts the same rules as `matches`: "text", ["a", "b"], /regex/, or a function.
const SECRET_NAMES = [/baites/];   // script: the name "Baites" leads to Ending 3

export const menuScenes = {
  // ---------- MAIN MENU (first page) ----------
  // `loader: true`: a blue loading bar fills up while every image, the music and the
  // fonts are preloaded (see engine/preload.js), then it turns into the Start button.
  menu: {
    type: "menu",
    background: "menu",
    title: "The Impossible Interview*",
    center: true,                       // title + Start in the middle of the screen
    cornerText: "*All the questions are inspired by real life interviews",
    loader: true,                       // loading bar first, then the Start button
    buttons: [{ text: "Start", next: "menu2" }],
  },

  // ---------- NAME SCENE (text + input field) ----------
  // The typed name is saved in stats.playerName. `next` is a function, so it
  // can send the player to the secret ending or to the map depending on the name.
  menu2: {
    type: "name",
    background: "menu",
    text: `JOB OFFER: BUSINESS OPERATIONS ASSOCIATE AND COORDINATION ANALYST
RAINFOREST CLOUD BRANCH

A company that started from a small little business in southern San Francisco. It is a for profit cloud service that intends to have more sustainable and ethical  data centers.  Our values are reflected in our company name where we work to help relocate our cloud infrastructures to the rainforest biomes where the sound can’t be heard by local communities and where water and resources are plentiful. This department is in a beautiful environment surrounded by nature and for nature. It allows for many never seen before species to be seen in local controlled areas. 
JOB DESCRIPTION

Long-term growth leads to business success — and here at Rainforest Cloud Branch, we welcome prospective team members who can help push our vision forward. 
We’re currently searching for an experienced Business Operations Associate and Coordination Analyst who can partner with multiple departments to drive measurable results that benefit our business. This will include a great time commitment and love of the craft.  Our ideal candidate is multifaceted and able to implement an effective approach that expands our reach, improves client relationships, saves the planet, trains our members and computes our findings. They will also actively seek to boost our revenue and our social standing by willingly complying to our diverse systems set in place by the higher ups. It is imperative that this position goes to a highly qualified young person who can speak and advocate for members of their unique community. 

SKILLS & QUALIFICATIONS
• Clear verbal and written communication in English, German, Chinese, French, and Hebrew
• Enthusiasm for the company and its infinite growth potential
• Love for a family-style work environment
• High motivation to collaborate with shareholders and provide a cushion for our wonderful CEO
• Willingness to take responsibility for risks taken by the CEO and his collaborators
• Love yourself, but love the job more
• Be ready to always choose Phill Baites as he becomes your new father figure
• Always smile and come to work with a happy attitude
• High support for the free market economy
• Relationships between colleagues are strictly prohibited without higher up approval 

REQUIRED QUALIFICATIONS
• Organizational and problem-solving skills
• Knowledge in: Rust, Python, Go, Java, C#, OCaml, COBOL, Fortran, Arch, Plankalkül, and Prolog
• Educational background in at least 3 of the following: Business, Computer Science, Electronics, Communications, Language & Literature, Gender Studies, Cooking, or Data Science

PREFERRED QUALIFICATIONS
• Culinary expertise
• Hydraulic craftsmanship`,   // shown as a scrollable black-on-white document (see DocPanel)
    placeholder: "Enter Your Name",
    next: (stats) => (matches(SECRET_NAMES, stats.playerName) ? "ending_daddy" : "menu3"),
  },

  // ---------- BEDROOM INTRO: narration + the "Check e-mail" answer ----------
  menu3: {
    type: "menu",
    background: "room",
    text: "It is a beautiful day to seize a wonderful corporate opportunity. After 482 different applications you were finally greeted with a different type of automatically generated email. One that only the lucky CVs with the correct key words the AI overlord deemed worthy were allowed to receive. You must get up and get ready to finally meet a human entity. Let’s get going, we shouldn't be late.",
    choices: [
      { text: "*Check e-mail*", next: "menu4" },
    ],
  },

  // ---------- INVITATION E-MAIL (a picture; the door code is written in it) ----------
  // softHover: the answer turns light transparent grey on hover instead of white.
  menu4: {
    type: "menu",
    background: "invitation",
    softHover: true,                    // hover = light transparent grey instead of white
    choices: [
      { text: "I should probably head out right now.", next: "menu5" },
    ],
  },

  // ---------- BEDROOM: no text bar (empty prompt), only an arrow to go outside ----------
  menu5: {
    type: "map",
    background: "room",
    prompt: "",                         // empty = the text bar is not drawn
    phone: PHONE.outside,               // what Chris says if you ask him here
    hotspots: [
      { label: "Outside", arrow: "left", x: 1, y: 58, w: 24, h: 34, next: "map1" },
    ],
  },

  // ---------- CLICKABLE MAP SCENE (no answer options, click a spot to move on) ----------
  // Left = Ending 2 (Free?), Right = the street. x / y / w / h are % of the screen.
  map1: {
    type: "map",
    background: "map",
    phone: PHONE.outside,
    prompt:
      "One way leads to financial freedom and a wonderful desk job with almost human benefits and the other leads to certain jobless doom. Another type of freedom I suppose.\n\nThere's nothing LEFT but for you to go RIGHT to your future employment",
    hotspots: [
      { label: "Left",  arrow: "left",  x: 14, y: 58, w: 24, h: 34, next: "ending_free" },
      { label: "Right", arrow: "right", x: 62, y: 58, w: 24, h: 34, next: "street" },
    ],
  },

  // ---------- STREET (background 4): two companies, only one is the right one ----------
  // Left arrow = the right company (leads to the door code), right arrow = Ending 6 (Lost).
  // `showLabel: true` = the name is always written under the arrow (other arrows stay blank).
  // No `prompt`, so there is no text bar (and no `phone`, so Chris says his default line).
  street: {
    type: "map",
    background: "street",
    prompt: "",
    hotspots: [
      { label: "Rainforest inc.", arrow: "left",  showLabel: true,  x: 14, y: 58, w: 24, h: 34, next: "building" },
      { label: "LockedAI inc.",  arrow: "right", showLabel: true, x: 62, y: 58, w: 24, h: 34, next: "ending_lost" },
    ],
  },
};
