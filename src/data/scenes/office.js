// ============================================================
// THE BUILDING DOOR + THE INTERVIEW (11 scored questions)
// ============================================================
import { endingByPoints, QUESTION_COUNT } from "../routing";   // picks the final ending / number of scored questions
import { PHONE } from "../phone";                              // what Chris the chatbot says on each scene

/* HOW SCORING WORKS
   Every answer is rated with a tier from 0 to 3 (3 = perfect, 0 = worst) and the
   tier is converted into points by the POINTS table below:
        tier 3 -> +2     tier 2 -> +1     tier 1 -> -1     tier 0 -> -2
   The points an answer really gives are written in the comment at the end of its line.
   The script's penalties map to tiers like this:  0 -> 3,  -1 -> 2,  -3 -> 1,  -5 -> 0.
   Answers the script left without a score were rated by hand, and some were
   adjusted afterwards. A perfect run is 11 x +2 = 22 points.
   The last question sends the player to an ending with endingByPoints (data/routing.js). */

// tier (0-3) -> points actually added to the player's total
const POINTS = { 0: -2, 1: -1, 2: 1, 3: 2 };

// a(text, tier, extra) builds one answer button:
//   text  = what the button says
//   tier  = 0-3 rating, turned into points with POINTS (stored in effects.points)
//   extra = optional overrides, e.g. { next: "ending_daddy" } to send this answer to a special scene
const a = (text, tier, extra = {}) => ({ text, effects: { points: POINTS[tier] }, ...extra });

// ---------- BUILDING DOOR (typed code) ----------
// The code (3350) is written in the invitation email.
// Right code -> the interview (q1) | wrong code -> Ending 5 | "I Don’t Know" button -> Ending 4
const buildingScenes = {
  building: {
    type: "text",                 // a typed-answer scene (see engine/Scene.jsx)
    background: "lock",             // the keypad picture
    phone: PHONE.code,              // Chris's (wrong) advice about the code
    question:
      "You've made it to the building. A big building like this is a dream come true for most. Let’s enter the code to go in.",
    placeholder: "Enter the code...",
    answers: [{ match: "3350", next: "q1" }],                 // Correct Code -> interview
    fallback: { next: "ending_deception" },                   // Wrong Code
    extra: [{ text: "I Don’t Know", next: "ending_honesty" }], // button next to the input
  },
};

// ---------- THE INTERVIEW (in order) ----------
// Each question: { question, phone (Chris's lines), choices: [answers built with a(...)] }.
// The comment at the end of each answer line = the points it gives.
const QUESTIONS = [
  {
    // ----- Q1 (scene id q1): Greet the interviewer -----
    question: (stats) => `Hello, ${stats.playerName}. Welcome.`,
    phone: PHONE.greet,
    choices: [
      a("Hello Mrs.Sanzame *reach out to shake her hand*", 3),   // +2
      a("Good morning... You look different from what I imagined", 0),   // -2
      a("...", 1),   // -1
      a("Let’s cut the chase. I’m here to sign the contract", 1),   // -1
    ],
  },
  {
    // ----- Q2 (scene id q2): Tell me about yourself -----
    question: "Tell me about yourself.",
    phone: PHONE.about,
    choices: [
      // secret branch: goes to Ending 3 (Daddy's favourite) instead of the next question
      a("I was born in a baby hospital down the road from my house. My father, Phil Baites-", 0, { next: "ending_daddy" }),   // -2
      a("Uhh…. I am a freshly graduated computer science student looking for a job. I have done 4 different internships and I am highly motivated to work at Tropicalforest inc.", 1),   // -1
      a("I am a hard working individual who believes in meritocracy and the potential of the free market economy.", 3),   // +2
      a("I am me. philosophically physically me.", 0),   // -2
    ],
  },
  {
    // ----- Q3 (scene id q3): Why do you want to work here? -----
    question: "Okay.. Why do you want to work here?",
    phone: PHONE.why,
    choices: [
      a("To contribute for the infinite growth of the company and work in a family environnement. ", 3),   // +2
      a("I would love to expand my horizons in a new office. I am straight out of masters and would love a job at your wonderful company.", 2),   // +1
      a("I just really need a job! I am a perfect fit for this position and didn’t want to do another masters to prolong unemployment.", 0),   // -2
      // secret branch: goes to Ending 2 (Free?) instead of the next question
      a("I don’t", 0, { next: "ending_free" }),   // -2
    ],
  },
  {
    // ----- Q4 (scene id q4): Where do you see yourself in 5 years? -----
    question: "Where do you see yourself in 5 years?",
    phone: PHONE.future,
    choices: [
      a("Working here I hope *winks*", 1),   // -1
      a("Climbing the corporate ladder and getting those promotions!", 2),   // +1
      a("I see myself married with 3 kids and a nice background. Maybe longer hair I’ve been meaning to grow it out but I always end up impulse cutting it. I also hope to have money to buy a house and you know normal stuff.", 0),   // -2
      a("I hope to be growing in my role and keep providing the best service for our CEO and shareholders.", 3),   // +2
    ],
  },
  {
    // ----- Q5 (scene id q5): What are your strengths? -----
    question: "What are your strengths?",
    phone: PHONE.strengths,
    choices: [
      a("My greatest strength is my lack of weakness", 0),   // -2
      a("These guns baby  MWAH MWAH *kisses biceps*", 0),   // -2
      a("I am really good at working in teams and also maintaining a focus in my work. I am very careful and meticulous in my work as I take great pride in my results.", 2),   // +1
      a("I would say it is my organizational and problem solving skills.", 3),   // +2
    ],
  },
  {
    // ----- Q6 (scene id q6): And what about your weaknesses? -----
    question: "And what about your weaknesses?",
    phone: PHONE.weaknesses,
    choices: [
      a("My weakness is that I have no weakness and that intimidates people", 1),   // -1
      a("I am too much of a perfectionist and it can translate in ways where the project might take a little longer but it will be exactly as asked. I can easily adapt everything but in my eyes there is no reason any client should receive a subpar product", 3),   // +2
      a("Those piercing eyes", 0),   // -2
      a("Fear of unemployment. This fear has crippled me to the point of almost struggling to be here today. So please help me get over this one weakness so I can only be a person with strengths", 1),   // -1
    ],
  },
  {
    // ----- Q7 (scene id q7): What is this recurring gap in your resume? -----
    question: "What is this recurring gap in your resume?",
    phone: PHONE.gap,
    choices: [
      a("Summer break? I worked part time at a cafe… Nothing related to the field so I didn’t mention it", 2),   // +1
      a("Rest is important. I value taking time for my personal growth and prioritise familial bonds as a way for recharging. I am able to grow emotionally through the people around me and be a better engineer.", 3),   // +2
      a("I don’t know *shrugs*", 1),   // -1
      a("Oh, I worked at the GAP for a few months.", 0),   // -2
    ],
  },
  {
    // ----- Q8 (scene id q8): Explain hardware-aware neural architecture search... -----
    question:
      "Explain affordable hardware-aware neural architecture search for deploying convolutional neural networks on ultra-low-power computing platforms in two minutes, starting now.",
    phone: PHONE.nas,
    choices: [
      a("The topic is rather diverse. I wouldn’t be able to explain the scope of the subject in such a short amount of time, but I will try my best.  Hardware-aware neural architecture search (HW-NAS) allows the integration of Convolutional Neural Networks (CNNs) in microcontrollers devices by automatically designing neural architectures that can fit prearranged hardware constraints. However, state-of-the-art HW-NAS target high-performance microcontrollers, whose power consumption does not meet sensing nodes requirements. This work presents a HW-NAS generating tiny CNNs that can run on ultra-low-power microcontrollers, featuring a lightweight search procedure enabling its execution even on embedded devices. Empirical results on three well-known benchmarks for tiny computer vision proved that the proposed HW-NAS was able to generate tiny CNNs while preserving state-of-the-art classification accuracy.", 3),   // +2
      a("Holy- Try saying that 10 times fast.", 0),   // -2
      a("The what now?", 0),   // -2
      a("I would explain it to you but you wouldn’t understand it. HR doesn’t really focus on these aspects and it would just be a loss of two minutes. I could make anything up and you wouldn’t know.", 1),   // -1
    ],
  },
  {
    // ----- Q9 (scene id q9): If you were an animal / a can of soup... -----
    question: "If you were an animal/a can of soup/some other random object, which one would you be?",
    phone: PHONE.animal,
    choices: [
      a("I am not a furry… Or whatever the object equivalent is so picking a fursona on the spot is a little hard.", 1),   // -1
      a("As per your job listing, animals aren’t allowed in the work place. I know a trick question when I hear one so I will be pleading the 5th.", 2),   // +1
      a("I’d be a fly on the wall when your boss is discussing your salary, so I can see how much you’re screwing me over.", 0),   // -2
      a("I would be a pen. Always useful and present everywhere no matter what. Pens are indispensable and it’s who I am striving to be.", 3),   // +2
    ],
  },
  {
    // ----- Q10 (scene id q10): How do I rate as an interviewer? -----
    question: "How do I rate as an interviewer?",
    phone: PHONE.rating,
    choices: [
      a("I brought my own interviewer to qualify this exact question.", 1),   // -1
      a("I don’t know… I’ve never gotten this far before…", 1),   // -1
      a("You were great. Your questions were concise, relevant and a great judge of my inherent knowledge and adaptability.", 3),   // +2
      a("Are you serious right now????", 0),   // -2
    ],
  },
  {
    // ----- Q11 (scene id q11): The hydraulic craftsmanship / kitchen sink question -----
    question:
      "The final question includes a technical interview. Do you have the dexterity and physical tools needed to handle hydraulic craftsmanship? If you were to be accompanied into a culinary facility, would you be able to use those skills on the inoperative washbasin?",
    phone: PHONE.sink,
    choices: [
      a("oh.. so you need someone to fix your kitchen sink. Did you only accept to interview me today so I can attempt to repair your kitchen sink?", 1),   // -1
      a("I would love to aid you in your humble request to repair your defective appliance in the communal gastronomical chamber, however I am currently unable to procure the tools required for this undertaking. I hope you understand.", 3),   // +2
      a("Excuse me?", 0),   // -2
      a("Sorry I am scared of tubes.", 1),   // -1
    ],
  },
];


// Safety check: warns in the browser console if routing.js has a wrong question count
if (QUESTIONS.length !== QUESTION_COUNT)
  console.warn(`office.js has ${QUESTIONS.length} questions but routing.js says QUESTION_COUNT = ${QUESTION_COUNT}`);

// Turn the list into scenes q1, q2, ... Each answer goes to the next question
// (unless it has its own `next`), and the last one goes to endingByPoints.
const interviewScenes = {};
QUESTIONS.forEach((q, i) => {
  const isLast = i === QUESTIONS.length - 1;                      // is this the final question?
  const nextId = isLast ? endingByPoints : `q${i + 2}`;           // where its answers lead
  interviewScenes[`q${i + 1}`] = {
    type: "quiz",
    background: "office",
    question: q.question,
    phone: q.phone,
    choices: q.choices.map((c) => ({ next: nextId, ...c })),      // an answer's own `next` wins over nextId
  };
});

// everything this file adds to the game: the door + q1 ... q11
export const officeScenes = { ...buildingScenes, ...interviewScenes };
