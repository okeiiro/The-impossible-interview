import { useState } from "react";
import Scene from "./engine/Scene";
import Music from "./components/Music";
import { SCENES } from "./data/scenes";
import { START_SCENE, INITIAL_STATS } from "./data/routing";

/* GAME: holds the current scene id and the player's stats (points, name, flags...). */
export default function Game() {
  const [sceneId, setSceneId] = useState(START_SCENE);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [delta, setDelta] = useState(0);   // points gained / lost by the last answer (for the meter)

  // Move to another scene.
  //   next    : a scene id OR a function (stats) => sceneId (receives the NEW stats)
  //   effects : numbers ADDED to stats, e.g. { affection: 2 }
  //   reset   : true to restart with INITIAL_STATS
  //   set     : values WRITTEN as-is into stats, e.g. { playerName: "Bob" }
  const goTo = (next, effects, reset, set) => {
    // 1. work out the new stats
    let newStats;
    if (reset) {
      newStats = { ...INITIAL_STATS };
    } else {
      newStats = { ...stats, ...(set || {}) };           // written values first
      for (const k in effects || {})                      // then added points
        newStats[k] = (newStats[k] || 0) + effects[k];
    }
    setStats(newStats);
    setDelta(reset ? 0 : (effects && effects.points) || 0);

    // 2. resolve where to go (fixed id, or decided by the stats)
    setSceneId(typeof next === "function" ? next(newStats) : next);
  };

  const scene = SCENES[sceneId];
  if (!scene) return <div className="stage">Missing scene: {sceneId}</div>;

  return (
    <div className="stage">
      <Music />   {/* looping background music, plays through every scene */}
      {/* key={sceneId} remounts the scene so the fade-in animation replays */}
      <Scene key={sceneId} scene={scene} stats={stats} goTo={goTo} showHome={sceneId !== START_SCENE} delta={delta} />
    </div>
  );
}