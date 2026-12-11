// The scene the game starts on (also where the home button leads)
export const START_SCENE = "menu";

// Variables tracked during play (points, player name, flags, etc.)
export const INITIAL_STATS = { points: 0, playerName: "" };

// ---------- POINT SYSTEM ----------
// Every interview answer is worth -2, -1, +1 or +2 points (+2 = the perfect answer,
// -2 = the worst one). See POINTS in office.js. There are 11 scored questions
// (office.js checks this number at load time).
export const POINTS_PER_QUESTION = 2;   // best score per question
export const QUESTION_COUNT = 11;       // number of scored questions
export const MAX_POINTS = POINTS_PER_QUESTION * QUESTION_COUNT; // 22 (min is -22)

// FINAL ENDING (used by the last interview question as its `next`):
//   perfect score (all +2s = 22)      -> you get the job
//   less than half of the max points  -> worst candidate of all time
//   anything in between               -> neutral "someone else was better" ending
export const endingByPoints = (stats) => {
  if (stats.points >= MAX_POINTS) return "ending_job";   // perfect run
  if (stats.points < -8) return "ending_worst";          // very low total
  return "ending_neutral";                                // everything else
};
