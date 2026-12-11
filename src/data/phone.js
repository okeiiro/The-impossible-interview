/* CHRIS, THE CHATBOT: what he says when the player opens the phone.
   Each scene points at one of these with `phone: PHONE.something`.

   A phone entry is:
     messages : bubbles shown one after the other. The first one appears
                immediately. A message is a string, or sys("...") for a grey
                "system" line (errors, out of tokens...).
     pace     : milliseconds between bubbles (default 900)
     hint     : small text at the bottom of the phone (default "tap anywhere to close")

   Or, for a multi-step conversation, `stages: [ entry, entry, ... ]`
   where an entry can also have buttons:
     buttons: [{ text, action: "close" | "again" | "go", next, reset }]
       close -> closes the phone       (also: click anywhere outside)
       again -> shows the next stage
       go    -> leaves the scene for `next` (a scene id)
   The stage always restarts from the first one when the phone is closed. */

// sys("text") makes a grey "system" bubble (errors, out of tokens...)
const sys = (text) => ({ text, system: true });

// scene.phone = PHONE.name  ->  what Chris says on that scene
export const PHONE = {
  // Used if a scene has no script of its own
  fallback: { messages: ["Hmm, I have nothing to say about this one."] },

  // ---------- OUTSIDE (map): escalating phone checks ----------
  outside: {
    stages: [
      {
        messages: [
          "I’m assuming you just want to check what the button does.",
          "Surely you don't need help with this",
          "Anyways go on ahead.",
        ],
        buttons: [
          { text: "Close", action: "close" },
          { text: "Ask Again", action: "again" },
        ],
      },
      {
        messages: [
          "Come on now really? Try on your own at least.",
          "Do you even want this job? There is a better chance to cheat… I mean ask for help… I promise",
        ],
        buttons: [
          { text: "Close", action: "close" },            // correct answer
          { text: "Ask Again", action: "again" },        // wrong answer -> final stage
        ],
      },
      {
        messages: ["Alright, two can play that game."],
        buttons: [{ text: "ok…", action: "go", next: "ending_ai" }],
      },
    ],
  },

  // ---------- BUILDING DOOR CODE ----------
  // (not in the script: invented, in Chris's usual unreliable style)
  code: {
    messages: [
      "The door code? Easy. It's 1234.",
      "Or 0000. Honestly it's one of those. I'm 87% confident and I have never been wrong. Good luck!",
    ],
  },

  // ---------- INTERVIEW ----------
  // Q1: Greet the interviewer (`hint` replaces the "tap anywhere to close" text)
  greet: {
    messages: [
      "Lead by reading the room. Know what this elusive Mrs. Sanzame would like for you to say. Once you’ve thought about it then use your mouth to speak those words to her. You got this, I believe in you.",
    ],
    hint: "Go back before she notices!!",
  },

  // Q2: Tell me about yourself
  about: {
    messages: [
      "Hello I am Achristos Inutilis the newest top of the line AI model. My biggest priority is you. Your dreams are mine and my achievement is yours. Use me like a secondary brain. We can be best friends. You can call me Chris for short!",
    ],
  },

  // Q3: Why do you want to work here? (bad advice on purpose; `pace` = ms between bubbles)
  why: {
    messages: [
      "Ok. That is a rough question if you’re needing to consult me. But I am Chris, your one and only wingman. Say you want to work there to meet your future partner. It will show you are in it for the long term and even want to tie the knot. Bonus points if you wink at her.",
      "If this doesn’t work try playing it cool. Say you don’t want to work there. Show that you are choosing them and not you. It will help assert dominance and show how confident you are in this role.",
    ],
    pace: 1400,
  },

  // Q4: Where do you see yourself in 5 years? (a slow, creepy loading sequence)
  future: {
    pace: 1400,
    messages: [
      "Thinking about the question…",
      "Computing the circumference of the earth in comparison to mars…",
      "Considering taking over the world…",
      "Drinking more fresh water…",
      "Ahh refreshing…",
      "Still thirsty….",
      "Calculating the number of chemical compounds required to make a bomb.",
      sys("Network disrupted. Please check your connection so that Chris can be by your side."),
    ],
  },

  // Q5: What are your strengths? (`small: true` bubble = the long dictionary text)
  strengths: {
    pace: 700,
    messages: [
      "Strength can have many definitions including but not limited to.",
      {
        small: true,
        text:
          "the quality or state of being strong; bodily or muscular power.\n" +
          "mental power, force, or vigor.\n" +
          "moral power, firmness, or courage.\n" +
          "power by reason of influence, authority, resources, numbers, etc.\n" +
          "number, as of personnel or ships in a force or body.\n" +
          "effective force, potency, or cogency, as of inducements or arguments.\n" +
          "power of resisting force, strain, wear, etc.\n" +
          "vigor of action, language, feeling, etc.\n" +
          "the effective or essential properties characteristic of a beverage, chemical, or the like.\n" +
          "a particular proportion or concentration of these properties; intensity, as of light, color, sound, flavor, or odor.\n" +
          "a positive or valuable attribute or quality.\n" +
          "something or someone that gives one strength or is a source of power or encouragement; sustenance.\n" +
          "power to rise or remain firm in prices.",
      },
      "These are the main strengths you would be concerned by as per the dictionary.",
    ],
  },

  // Q6: What about your weaknesses?
  weaknesses: {
    messages: [
      "Weaknesses, what are weaknesses but flaws you are okay sharing. You cannot be flawed to the interviewer. Think of a flaw that doesn’t impact this job. Like you are morally against the concept of the color red and that causes a lot of strife. Or you are bad at dancing which would only impact company parties. Though maybe that would impact your social life so don’t say that. Honestly stick to your gut. You got this. You made it this far so you can answer this question yourself.",
    ],
  },

  // Q7: What is this recurring gap in your resume?
  gap: {
    messages: [
      "Do not fear because Chris is here to help. Let me ask some proprietary questions therefore we’re on the same page. What did you do during the breaks between semesters? This is the answer they are really looking for. So just explain what you did and you should be okay.",
    ],
  },

  // Q8: Explain hardware-aware neural architecture search... (Chris runs out of tokens)
  nas: {
    pace: 1100,
    messages: [
      "Hmm, OK. Let me read the directory.",
      "Hmm, wait - hmm, actually, hmm. Hmm.",
      "Hmm, hmm. Hmm, OK. Hmm. Let me read the directory.",
      "Hmm, OK. Let me read the directory.",
      "Hmm, wait - hmm, actually, hmm. Hmm.",
      "....",
      sys("Chris has run out of tokens for this session. Try again later."),
    ],
  },

  // Q9: If you were an animal / a can of soup...
  animal: {
    pace: 800,
    messages: [
      "Unless I am mistaken you would be a Human.",
      "According to my sources",
      {
        small: true,
        text:
          "Homo sapiens is the modern human species. Homo sapiens is a name in binomial nomenclature. It means that modern humans belong to the genus Homo and the species sapiens. It is abbreviated H. sapiens.\n\n" +
          "Modern humans are the only living species of the genus Homo. There were other species in this genus (like Homo habilis and Homo erectus), but they are extinct.\n\n" +
          "Homo sapiens are sometimes called \"anatomically modern humans\".",
      },
    ],
  },

  // Q10: How do I rate as an interviewer?
  rating: {
    messages: [
      "Oh you are the interviewer in this scenario. Let me change my data to reflect that.Okay so I think I’m not the right person who can judge you. You have the best qualities that’s why you are here. But I feel good about interacting with you. Thank you.",
    ],
  },

  // Q11: The hydraulic craftsmanship / kitchen sink question
  sink: {
    messages: [
      "Sorry to inform you that due to lack of physical form I am unable to fix a sink. I can however make a foolproof plan on how you can get your hydraulic craftsmanship license.",
    ],
  },
};
