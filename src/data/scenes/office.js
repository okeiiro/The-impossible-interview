import { endingByPoints, QUESTION_COUNT } from "../routing";
import { PHONE } from "../phone";

/* THE BUILDING + THE INTERVIEW
   Scoring: every answer is rated with a tier 0-3 (3 = perfect, 0 = worst) and
   converted by POINTS below:  3 -> +2,  2 -> +1,  1 -> -1,  0 -> -2.
   The script's penalties map to tiers like this:  0 -> 3,  -1 -> 2,  -3 -> 1,  -5 -> 0.
   Answers the script left without a score were rated by hand (see "judged").
   The last question sends the player to an ending with endingByPoints. */

// tier (0-3) -> points actually added to the player's total
const POINTS = { 0: -2, 1: -1, 2: 1, 3: 2 };

// a(text, tier, extra) builds one answer; `extra` can override `next` (secret branches)
const a = (text, tier, extra = {}) => ({ text, effects: { points: POINTS[tier] }, ...extra });

// ---------- BUILDING DOOR (typed code) ----------
// The code (3350) is written in the invitation email.
const buildingScenes = {
  building: {
    type: "text",
    background: "lock",
    phone: PHONE.code,
    question:
      "You've made it to the building. What awaits you must be so so exciting. A big building like this is a dream come true for most. Let’s enter the code to go in.",
    placeholder: "Enter the code...",
    answers: [{ match: "3350", next: "q1" }],                 // Correct Code -> interview
    fallback: { next: "ending_deception" },                   // Wrong Code
    extra: [{ text: "I Don’t Know", next: "ending_honesty" }], // button next to the input
  },
};

// ---------- THE INTERVIEW (in order) ----------
const QUESTIONS = [
  {
    // Greet the interviewer
    question: (stats) => `Hello, ${stats.playerName}. Welcome.`,
    phone: PHONE.greet,
    choices: [
      a("Hello Mrs.Sanzamee *reach out to shake her hand*", 3),
      a("Howdy m'lady *bows and tips hat*", 2),
      a("*get on your knees* PLEASE PLEASE PLEASE I NEED THIS!!", 0),
      a("Let’s cut the chase. I’m here to sign the contract", 2),
    ],
  },
  {
    question: "Tell me about yourself.",
    phone: PHONE.about,
    choices: [
      // secret branch: Ending 3
      a("I was born in a baby hospital down the road from my house. Well I guess at the time it wasn't my house... Because I wasn't born yet. Though when I was born then it became my house. My father is named Phil Baites .....", 0, { next: "ending_daddy" }),
      a("Uhh…. I am a freshly graduated computer science student looking for a job after my masters. I have done 4 different internships as you can see. I am highly motivated to start out at a junior developer at your wonderful company.", 3),
      a("I am a hard working individual who loves a challenge and wants to start working as soon as possible.", 2),
      a("I am me. philosophically physically me.", 0),
    ],
  },
  {
    question: "Why do you want to work here?",
    phone: PHONE.why,
    choices: [
      a("Money and like a line on my CV", 0),
      a("I would love to expand my horizons in a new office. I am straight out of masters and would love a job in your wonderful company. I was stoked at the fact I even managed to get this opportunity and I am simply here to seize it.", 3),
      a("I just really need a job man. I am fit for the job and didn’t want to do a doctorate and prolong unemployment.", 2),
      // secret branch: Ending 2
      a("I don’t", 0, { next: "ending_free" }),
    ],
  },
  {
    question: "Where do you see yourself in 5 years?",
    phone: PHONE.future,
    choices: [
      a("Working here I hope *winks*", 2),
      a("Anywhere that’s better than here frankly", 2),
      a("I see myself married with 3 kids and a nice background. Maybe longer hair I’ve been meaning to grow it out but I always end up impulse cutting it. I also hope to have money to buy a house and you know normal stuff.", 0),
      a("I hope to be growing in my role and come out the top with profound knowledge", 3),
    ],
  },
  {
    question: "What are your strengths?",
    phone: PHONE.strengths,
    choices: [
      a("My greatest strength is my lack of weakness", 2),      // script said (1): read as -1
      a("These guns baby  MWAH MWAH *kisses biceps*", 0),
      a("I am really good at working in teams and also maintaining a focus in my work. I am very careful and meticulous in my work as I take great pride in my results.", 3),
      a("My main strength is my ability to get everything I want. Meaning this job is in my grasp.", 1),
    ],
  },
  {
    question: "What are your weaknesses?",
    phone: PHONE.weaknesses,
    choices: [
      a("My weakness is that I have no weakness and that intimidates people", 2),
      a("I am too much of a perfectionist and it can translate in ways where the project might take a little longer but it will be exactly as asked. I can easily adapt everything but in my eyes there is no reason any client should receive a subpar product", 3),
      a("Those piercing eyes *smirks suggestively *", 0),
      a("Fear of unemployment. This fear has crippled me to the point of almost struggling to be here today. So please please help me get over this one weakness so I can only be a person with strengths", 2),
    ],
  },
  {
    question: "What is this recurring gap in your resume?",
    phone: PHONE.gap,
    choices: [
      a("Summer break? I worked part time at a cafe… Nothing related to the field so I didn’t mention it", 2),
      a("Rest is important. I value taking time for my personal growth and prioritise familial bonds as a way for recharging. I am able to grow emotionally through the people around me and be a better computer scientist.", 3),
      a("I don’t know *shrugs*", 1),                           // judged
      a("Oh, I worked at the GAP for a few months.", 0),       // judged
    ],
  },
  {
    question:
      "Explain affordable hardware-aware neural architecture search for deploying convolutional neural networks on ultra-low-power computing platforms in two minutes, starting now.",
    phone: PHONE.nas,
    choices: [
      a("The topic is rather diverse. I wouldn’t be able to explain the scope of the subject in such a short amount of time, but I will try my best.  Hardware-aware neural architecture search (HW-NAS) allows the integration of Convolutional Neural Networks (CNNs) in microcontrollers devices by automatically designing neural architectures that can fit prearranged hardware constraints. However, state-of-the-art HW-NAS target high-performance microcontrollers, whose power consumption does not meet sensing nodes requirements. This work presents a HW-NAS generating tiny CNNs that can run on ultra-low-power microcontrollers, featuring a lightweight search procedure enabling its execution even on embedded devices. Empirical results on three well-known benchmarks for tiny computer vision proved that the proposed HW-NAS was able to generate tiny CNNs while preserving state-of-the-art classification accuracy.", 3),
      a("Holy yappathon. Try saying that 10 times fast.", 1),    // judged
      a("The what now?", 2),                                    // judged
      a("I would explain it to you but you wouldn’t understand it. HR doesn’t really focus on these aspects and it would just be a loss of two minutes. I could make anything up and you wouldn’t know.", 0),
    ],
  },
  {
    question: "If you were an animal/a can of soup/some other random object, which one would you be?",
    phone: PHONE.animal,
    choices: [
      a("I am not a furry… Or whatever the object equivalent is so picking a fursona on the spot is a little hard.", 1),   // judged
      a("As per your job listing, animals aren’t allowed in the work place. I know a trick question when I hear one so I will be pleading the 5th.", 2),   // judged
      a("I’d be a fly on the wall when your boss is discussing your salary, so I can see how much you’re screwing me over.", 0),   // judged
      a("I would be a pen. Always useful and present everywhere no matter what. Pens are indispensable and it’s who I am striving to be.", 3),   // judged
    ],
  },
  {
    question: "How do I rate as an interviewer?",
    phone: PHONE.rating,
    choices: [
      a("I brought my own interviewer to qualify this exact question.", 1),   // judged
      a("I don’t know… I’ve never gotten this far before…", 2),               // judged
      a("You were great. Your questions were concise, relevant and a great judge of my inherent knowledge and adaptability.", 3),
      a("Are you serious right now????", 0),
    ],
  },
  {
    question:
      "The final question includes a technical interview. Do you have the dexterity and physical tools needed to handle hydraulic craftsmanship? If you were to be accompanied into a culinary facility, would you be able to use those skills on the inoperative washbasin?",
    phone: PHONE.sink,
    choices: [
      a("oh.. so you need someone to fix your kitchen sink. Did you only accept to interview me today so I can attempt to repair your kitchen sink?", 1),   // judged
      a("I would love to aid you in your humble request to repair your defective appliance in the communal gastronomical chamber, however I am currently unable to procure the tools required for this undertaking. I hope you understand.", 3),
      a("Excuse me?", 0),                                                     // judged
      a("Sorry I am scared of tubes.", 2),                                    // judged
    ],
  },
];

if (QUESTIONS.length !== QUESTION_COUNT)
  console.warn(`office.js has ${QUESTIONS.length} questions but routing.js says QUESTION_COUNT = ${QUESTION_COUNT}`);

// Turn the list into scenes q1, q2, ... Each answer goes to the next question
// (unless it has its own `next`), and the last one goes to endingByPoints.
const interviewScenes = {};
QUESTIONS.forEach((q, i) => {
  const isLast = i === QUESTIONS.length - 1;
  const nextId = isLast ? endingByPoints : `q${i + 2}`;
  interviewScenes[`q${i + 1}`] = {
    type: "quiz",
    background: "office",
    question: q.question,
    phone: q.phone,
    choices: q.choices.map((c) => ({ next: nextId, ...c })),
  };
});

export const officeScenes = { ...buildingScenes, ...interviewScenes };
