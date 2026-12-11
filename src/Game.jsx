import { useState } from "react";
import Scene from "./engine/Scene";                          // draws one scene
import Music from "./components/Music";                      // looping background music
import { usePreload } from "./engine/preload";               // loads every asset before the game starts
import { PRELOAD_TASKS } from "./data/assets";               // the list of things to preload
import { SCENES } from "./data/scenes";                      // all the scenes of the story
import { START_SCENE, INITIAL_STATS } from "./data/routing"; // first scene + starting stats

/* GAME: holds the current scene id and the player's stats (points, name, flags...).
   Every button in the game ends up calling goTo() below to change scene. */
export default function Game() {
  const [sceneId, setSceneId] = useState(START_SCENE);   // id of the scene being shown
  const [stats, setStats] = useState(INITIAL_STATS);     // points, player name...
  const [delta, setDelta] = useState(0);                 // points gained / lost by the last answer (for the meter)

  // Loading state of the images / music / fonts: { progress: 0 to 1, ready: true | false }.
  // The first menu scene shows a loading bar until `ready` is true, then its Start button.
  const loading = usePreload(PRELOAD_TASKS);

  // Move to another scene.
  //   next    : a scene id OR a function (stats) => sceneId (receives the NEW stats)
  //   effects : numbers ADDED to stats, e.g. { points: 2 }
  //   reset   : true to restart with INITIAL_STATS
  //   set     : values WRITTEN as-is into stats, e.g. { playerName: "Bob" }
  const goTo = (next, effects, reset, set) => {
    // 1. work out the new stats
    let newStats;
    if (reset) {
      newStats = { ...INITIAL_STATS };                    // restart: back to the starting values
    } else {
      newStats = { ...stats, ...(set || {}) };            // written values first
      for (const k in effects || {})                      // then added points
        newStats[k] = (newStats[k] || 0) + effects[k];
    }
    setStats(newStats);
    setDelta(reset ? 0 : (effects && effects.points) || 0);

    // 2. resolve where to go (fixed id, or decided by the stats)
    setSceneId(typeof next === "function" ? next(newStats) : next);
  };

  // Safety net: a typo in a scene id shows this message instead of a blank screen
  const scene = SCENES[sceneId];
  if (!scene) return <div className="stage">Missing scene: {sceneId}</div>;

  return (
    <div className="stage">
      <Music />   {/* looping background music, plays through every scene */}
      {/* key={sceneId} remounts the scene so the fade-in animation replays.
          The home button is hidden on the very first page. */}
      <Scene
        key={sceneId}
        scene={scene}
        stats={stats}
        goTo={goTo}
        showHome={sceneId !== START_SCENE}
        delta={delta}
        loading={loading}
      />
    </div>
  );
}
