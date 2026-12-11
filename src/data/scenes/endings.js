/* ENDINGS
   Text endings (1-6) show a title + text card. The three final endings (7-9,
   reached through endingByPoints in data/routing.js) are just the email image
   background + a small title/verdict tag on top (`verdict`: good | neutral | bad)
   + a "Back to menu" button (`type: "end"` with `email: true`).
   `reset: true` clears the points on restart. */
// the button shared by every ending: goes back to the first page and restarts the game
const back = [{ text: "Back to menu", next: "menu", reset: true }];

export const endingScenes = {
  // ---------- 1-6: text endings ----------
  // Ending 1: you asked Chris for help one time too many
  ending_ai: {
    type: "end",
    background: "map",
    title: "Ending 1: AI stole your job and cognitive thinking",
    text: "You have lost all cognitive function or were simply trying to be annoying. Either way you\nDON'T GET THE JOB",
    buttons: back,
  },
  // Ending 2: you chose the left path on the map, or answered "I don't" to why you want the job
  ending_free: {
    type: "end",
    background: "room",
    title: "Ending 2: Free?",
    text: "It's dark, scary and a little nauseating but you're Free. You truly are one liberated individual or unable to think for yourself.",
    buttons: back,
  },
  // Ending 3: secret, the name Baites or "my father, Phil Baites"
  ending_daddy: {
    type: "end",
    background: "office",
    title: "Ending 3: Daddy’s favourite",
    text: "CONGRATULATIONS! YOU ARE THE EXACT CANDIDATE WE ARE LOOKING FOR DOWN TO YOUR GENES. THE BLOOD THAT RUNS THROUGH YOU IS THE BLOOD THIS COMPANY IS MADE FOR. YOU WILL BE SHOOTING THROUGH THAT GLASS CEILING ANY TIME WITH YOUR EXPERTISE AND HOME LIFE.",
    buttons: back,
  },
  // Ending 4: you pressed "I Don't Know" at the door code
  ending_honesty: {
    type: "end",
    background: "menu",
    title: "Ending 4: Honesty",
    text: "Honesty is highly valued at our company. Unfortunately our organization and attentiveness are appreciated more… You do not get the job….",
    buttons: back,
  },
  // Ending 5: wrong door code
  ending_deception: {
    type: "end",
    background: "map",
    title: "Ending 5: Deception",
    text: "Deception is only valued in senior positions at our company. Unfortunately this is an entry level position that requires 5 years of extensive experience.",
    buttons: back,
  },
  // Ending 6: you followed the LockedAI inc. arrow in the street
  ending_lost: {
    type: "end",
    background: "street",
    title: "Ending 6: Lost",
    text: "You lost your way and missed the interview. You obviously don't get the job because you somehow got lost in your own city... I don't know how that is even possible, All things considered. Though reading is not an easy skill to master. Either way, you will make it home... Hopefully. ",
    buttons: back,
  },

  // ---------- 7-9: email endings, chosen by points (see endingByPoints in data/routing.js) ----------
  // Ending 7: you were perfect... but so was someone else
  ending_neutral: { type: "end", email: true, background: "endmid", verdict: "neutral",
 buttons: back },
  // Ending 8: WCOAT - Worst Candidate Of All Time
  ending_worst: { type: "end", email: true, background: "endbad", verdict: "bad",
  buttons: back },
  // Ending 9: you got the job (perfect score)
  ending_job: { type: "end", email: true, background: "endgood", verdict: "good",
buttons: back },
};
