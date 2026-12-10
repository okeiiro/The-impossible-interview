/* ENDINGS
   Text endings (1-5) show a title + text card. The three final endings (6-8,
   reached through endingByPoints in data/routing.js) are just the email image
   background + a small title/verdict tag on top (`verdict`: good | neutral | bad)
   + a "Back to menu" button (`type: "end"` with `email: true`).
   `reset: true` clears the points on restart. */
const back = [{ text: "Back to menu", next: "menu", reset: true }];

export const endingScenes = {
  // ---------- 1-5: text endings ----------
  ending_ai: {
    type: "end",
    background: "map",
    title: "Ending 1: AI stole your job and cognitive thinking",
    text: "You have lost all cognitive function or were simply trying to be annoying. Either way you\nDON'T GET THE JOB",
    buttons: back,
  },
  ending_free: {
    type: "end",
    background: "room",
    title: "Ending 2: Free?",
    text: "It's dark, scary and a little nauseating but you're Free. You truly are one liberated individual or unable to think for yourself.",
    buttons: back,
  },
  ending_daddy: {
    type: "end",
    background: "office",
    title: "Ending 3: Daddy’s favourite",
    text: "CONGRATULATIONS! YOU ARE THE EXACT CANDIDATE WE ARE LOOKING FOR DOWN TO YOUR GENES. THE BLOOD THAT RUNS THROUGH YOU IS THE BLOOD THIS COMPANY IS MADE FOR. YOU WILL BE SHOOTING THROUGH THAT GLASS CEILING ANY TIME WITH YOUR EXPERTISE AND HOME LIFE.",
    buttons: back,
  },
  ending_honesty: {
    type: "end",
    background: "menu",
    title: "Ending 4: Honesty",
    text: "Honesty is highly valued at our company. Unfortunately our organization and attentiveness are appreciated more… You do not get the job….",
    buttons: back,
  },
  ending_deception: {
    type: "end",
    background: "map",
    title: "Ending 5: Deception",
    text: "Deception is only valued in senior positions at our company. Unfortunately this is an entry level position that requires 5 years of extensive experience.",
    buttons: back,
  },
  ending_lost: {
    type: "end",
    background: "street",
    title: "Ending 9: Lost",
    text: "You lost your way and missed the interview. You obviously don't get the job because you somehow got lost in your own city... I don't know how that is even possible, All things considered. Though reading is not an easy skill to master. Either way, you will make it home... Hopefully. ",
    buttons: back,
  },

  // ---------- 6-8: email endings, chosen by points ----------
  // Ending 6: you were perfect... but so was someone else
  ending_neutral: { type: "end", email: true, background: "endmid", verdict: "neutral",
 buttons: back },
  // Ending 7: WCOAT - Worst Candidate Of All Time
  ending_worst: { type: "end", email: true, background: "endbad", verdict: "bad",
  buttons: back },
  // Ending 8: you got the job (perfect score)
  ending_job: { type: "end", email: true, background: "endgood", verdict: "good",
buttons: back },
};
