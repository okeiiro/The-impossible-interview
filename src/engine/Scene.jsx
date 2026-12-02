import Choices from "../components/Choices";
import QuestionBox from "../components/QuestionBox";
import Hotspots from "../components/Hotspots";
import TextAnswer from "../components/TextAnswer";
import { matches } from "./matches";
import { BACKGROUNDS } from "../data/backgrounds";
import { CHARACTERS } from "../data/characters";

/* SCENE RENDERER
   Builds each scene out of stacked layers: background -> characters ->
   hotspots -> UI -> overlay. To add a new scene type, add a block below. */
export default function Scene({ scene, stats, goTo }) {
  const Background = BACKGROUNDS[scene.background] || (() => null);

  // Lets any text field in the scene data be a string OR a function of the stats
  // e.g. question: (stats) => `Nice to meet you, ${stats.playerName}.`
  const t = (v) => (typeof v === "function" ? v(stats) : v);

  // Called when any button / hotspot is clicked:
  // adds points (effects), writes values (set), resets (reset), then changes scene (next)
  const pick = (item) => goTo(item.next, item.effects, item.reset, item.set);

  return (
    <div className="scene">
      {/* LAYER 1: background */}
      <div className="layer layer-background"><Background /></div>

      {/* LAYER 2: characters / sprites */}
      <div className="layer layer-characters">
        {(scene.characters || []).map((c, i) => {
          const Char = CHARACTERS[c.id];
          return Char ? <Char key={i} {...c} /> : null;
        })}
      </div>

      {/* LAYER 3: clickable hotspots (map scenes only) */}
      {scene.type === "map" && <Hotspots hotspots={scene.hotspots} onPick={pick} />}

      {/* LAYER 4: UI on top (question, choices, menus) */}
      <div className="layer layer-ui">
        {scene.type === "menu" && (
          <>
            <div className="menu-title">{t(scene.title)}</div>
            <div className="menu-buttons">
              {scene.buttons.map((b, i) => (
                <button key={i} className="choice" onClick={() => pick(b)}>{b.text}</button>
              ))}
            </div>
          </>
        )}

        {scene.type === "map" && <QuestionBox>{t(scene.prompt)}</QuestionBox>}

        {scene.type === "quiz" && (
          <>
            <QuestionBox>{t(scene.question)}</QuestionBox>
            <Choices choices={scene.choices} onPick={pick} />
          </>
        )}

        {/* TYPED-ANSWER SCENE: first answer whose `match` fits wins, else `fallback` */}
        {scene.type === "text" && (
          <>
            <QuestionBox>{t(scene.question)}</QuestionBox>
            <TextAnswer
              placeholder={scene.placeholder}
              onSubmit={(typed) =>
                pick(scene.answers.find((a) => matches(a.match, typed)) || scene.fallback)
              }
            />
          </>
        )}

        {/* NAME SCENE: text + input; the typed name is saved in stats.playerName,
            then we go to `next` (a scene id OR a function (stats) => sceneId) */}
        {scene.type === "name" && (
          <>
            <QuestionBox>{t(scene.text)}</QuestionBox>
            <TextAnswer
              placeholder={scene.placeholder || "Your name..."}
              onSubmit={(typed) =>
                pick({ next: scene.next, set: { playerName: typed.trim() } })
              }
            />
          </>
        )}

        {/* CUSTOM SCENE: free JSX for one-off scenes (scene file must be .jsx) */}
        {scene.type === "custom" && scene.render({ stats, pick })}

        {scene.type === "end" && (
          <>
            <div className="menu-title">{t(scene.title)}</div>
            <QuestionBox>{t(scene.text)}</QuestionBox>
            <div className="menu-buttons">
              {scene.buttons.map((b, i) => (
                <button key={i} className="choice" onClick={() => pick(b)}>{b.text}</button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* LAYER 5: overlay (vignette, dialogue effects, debug info...) */}
      <div className="layer layer-overlay">
        {/* Example debug display: remove when you don't need it */}
        <div style={{ position: "absolute", right: 8, top: 4, fontSize: 12, opacity: 0.6 }}>
          {stats.playerName ? stats.playerName + " · " : ""}affection: {stats.affection}
        </div>
      </div>
    </div>
  );
}