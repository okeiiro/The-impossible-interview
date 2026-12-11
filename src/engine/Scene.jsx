import { useState } from "react";
import Choices from "../components/Choices";         // answer buttons
import QuestionBox from "../components/QuestionBox"; // question / narration box
import Hotspots from "../components/Hotspots";       // clickable arrows on map scenes
import TextAnswer from "../components/TextAnswer";   // typed answers
import DocPanel from "../components/DocPanel";       // scrollable job offer
import Phone from "../components/Phone";             // Chris's phone popup
import Meter from "../components/Meter";             // points meter
import LoadingBar from "../components/LoadingBar";   // loading bar of the first menu
import { matches } from "./matches";                 // typed answer rules
import { BACKGROUNDS } from "../data/backgrounds";   // background name -> image component
import { CHARACTERS } from "../data/characters";     // character id -> sprite component
import { PHONE } from "../data/phone";               // Chris's lines

// Scene types that get the chatbot button (not the menus, not the endings)
const CHATBOT_TYPES = ["map", "quiz", "text"];

/* SCENE RENDERER
   Builds each scene out of stacked layers: background -> characters ->
   hotspots -> UI -> controls (home / chatbot buttons) -> chatbot popup.
   To add a new scene type, add a block in the UI layer below.
     scene   : the scene data (see data/scenes/)
     stats   : the player's stats (points, name...)
     goTo    : changes scene (defined in Game.jsx)
     showHome: show the home button (hidden on the first page)
     delta   : points gained / lost by the last answer (for the meter)
     loading : { ready, progress } of the asset preloading (first menu only) */
export default function Scene({ scene, stats, goTo, showHome, delta, loading = { ready: true, progress: 1 } }) {
  // the background component of this scene (or nothing if the name is unknown)
  const Background = BACKGROUNDS[scene.background] || (() => null);
  const [phoneOpen, setPhoneOpen] = useState(false);   // is Chris's phone open?

  // Lets any text field in the scene data be a string OR a function of the stats
  // e.g. question: (stats) => `Nice to meet you, ${stats.playerName}.`
  const t = (v) => (typeof v === "function" ? v(stats) : v);

  // Called when any button / hotspot is clicked:
  // adds points (effects), writes values (set), resets (reset), then changes scene (next)
  const pick = (item) => goTo(item.next, item.effects, item.reset, item.set);

  const hasChatbot = CHATBOT_TYPES.includes(scene.type);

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
        {/* MENU SCENE: optional big `title`, optional normal `text`, `choices` or `buttons`.
            center: true puts the title and buttons in the middle of the screen.
            low: true puts the buttons lower on the screen; small: true shrinks the text;
            textAtBottom: true puts the text under the picture;
            loader: true shows a loading bar instead of the buttons until every asset is loaded. */}
        {scene.type === "menu" && (
          <>
            {scene.title && <div className={`menu-title${scene.center ? " center" : ""}`}>{t(scene.title)}</div>}
            {/* small text in the bottom right corner */}
            {scene.cornerText && <div className="corner-text">{scene.cornerText}</div>}
            {scene.text && <QuestionBox small={scene.small} bottom={scene.textAtBottom}>{t(scene.text)}</QuestionBox>}
            {/* `choices` = a normal answer box (same as the interview). `buttons` = round menu buttons. */}
            {scene.choices && <Choices choices={scene.choices} onPick={pick} soft={scene.softHover} />}
            {scene.buttons && (
              <div className={`menu-buttons${scene.low ? " low" : ""}${scene.textAtBottom ? " lowest" : ""}${scene.center ? " center" : ""}`}>
                {/* first menu only: the loading bar replaces the buttons (Start) until everything is loaded */}
                {scene.loader && !loading.ready ? (
                  <LoadingBar progress={loading.progress} />
                ) : (
                  scene.buttons.map((b, i) => (
                    <button key={i} className="choice" onClick={() => pick(b)}>{b.text}</button>
                  ))
                )}
              </div>
            )}
          </>
        )}

        {/* MAP SCENE: the text bar only exists when there is a prompt (the arrows are the hotspots above) */}
        {scene.type === "map" && !!t(scene.prompt) && <QuestionBox small>{t(scene.prompt)}</QuestionBox>}

        {/* QUIZ SCENE: question on top, answers at the bottom */}
        {scene.type === "quiz" && (
          <>
            <QuestionBox>{t(scene.question)}</QuestionBox>
            <Choices choices={scene.choices} onPick={pick} />
          </>
        )}

        {/* TYPED-ANSWER SCENE: first answer whose `match` fits wins, else `fallback`.
            `extra` adds buttons next to the input (e.g. "I don't know"). */}
        {scene.type === "text" && (
          <>
            <QuestionBox>{t(scene.question)}</QuestionBox>
            <TextAnswer
              placeholder={scene.placeholder}
              extra={scene.extra}
              onPick={pick}
              onSubmit={(typed) =>
                pick(scene.answers.find((a) => matches(a.match, typed)) || scene.fallback)
              }
            />
          </>
        )}

        {/* NAME SCENE: scrollable black-on-white document + name input; the typed
            name is saved in stats.playerName, then we go to `next`
            (a scene id OR a function (stats) => sceneId) */}
        {scene.type === "name" && (
          <>
            <DocPanel text={t(scene.text)} />
            <TextAnswer
              placeholder={scene.placeholder || "Your name..."}
              buttonText="Apply"
              soft
              onSubmit={(typed) =>
                pick({ next: scene.next, set: { playerName: typed.trim() } })
              }
            />
          </>
        )}

        {/* CUSTOM SCENE: free JSX for one-off scenes (scene file must be .jsx) */}
        {scene.type === "custom" && scene.render({ stats, pick })}

        {/* ENDING: a title + text card, or (email: true) just the background image */}
        {scene.type === "end" && (
          scene.email ? (
            <>
              {/* small tag above the email image: title + verdict (good / neutral / bad) */}
              {scene.title && (
                <div className="end-tag">
                  <span>{t(scene.title)}</span>
                  {scene.verdict && <b className={scene.verdict}>{scene.verdict.toUpperCase()} ENDING</b>}
                </div>
              )}
              <div className="email-back">
                {scene.buttons.map((b, i) => (
                  <button key={i} className="choice" onClick={() => pick(b)}>{b.text}</button>
                ))}
              </div>
            </>
          ) : (
            <div className="end-wrap">
              {/* the dark card with the ending's title and text */}
              <div className="end-card">
                <div className="end-title">{t(scene.title)}</div>
                <div className="end-text">{t(scene.text)}</div>
              </div>
              <div className="end-buttons">
                {scene.buttons.map((b, i) => (
                  <button key={i} className="choice" onClick={() => pick(b)}>{b.text}</button>
                ))}
              </div>
            </div>
          )
        )}
      </div>

      {/* LAYER 5: controls that stay on every page: home (top left), points meter (left), chatbot (bottom right) */}
      <div className="layer layer-controls">
        {/* points meter: interview questions only */}
        {scene.type === "quiz" && <Meter points={stats.points} delta={delta} />}
        {/* home button: goes back to the first page and restarts the game (reset = true) */}
        {showHome && (
          <button className="home-btn" aria-label="Home" title="Back to the first page"
                  onClick={() => goTo("menu", null, true)}>
            <svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="currentColor"
                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10" /><path d="M10 20v-6h4v6" />
            </svg>
          </button>
        )}
        {/* chatbot button: opens Chris's phone */}
        {hasChatbot && (
          <button className="chat-btn" aria-label="Ask Chatbot" title="Ask Chatbot"
                  onClick={() => setPhoneOpen(true)}>
            <svg viewBox="0 0 24 24" width="52%" height="52%" fill="none" stroke="currentColor"
                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12Z" />
              <path d="M9 11.5h.01M12 11.5h.01M15 11.5h.01" strokeWidth="2.6" />
            </svg>
            <span>Ask Chatbot</span>
          </button>
        )}
      </div>

      {/* LAYER 6: Chris's phone. Click anywhere to close it.
          A scene without its own `phone` lines uses PHONE.fallback. */}
      {phoneOpen && (
        <Phone
          phone={scene.phone || PHONE.fallback}
          onClose={() => setPhoneOpen(false)}
          onGo={pick}
        />
      )}
    </div>
  );
}
