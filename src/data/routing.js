// The scene the game starts on
export const START_SCENE = "menu";

// Variables tracked during play (points, player name, flags, etc.)
export const INITIAL_STATS = { affection: 0, playerName: "" };

// POINT-BASED ROUTING
// Any `next` can be a function that receives the stats and returns a scene id.
// Edit the thresholds, or check several stats / flags (e.g. stats.metGirl && ...).
// You can also use it mid-game to skip or unlock scenes, not only for endings.
export const endingByPoints = (stats) => {
  if (stats.affection >= 4) return "ending_good";
  if (stats.affection >= 2) return "ending_neutral";
  return "ending_bad";
};