// ANSWER BUTTONS
// Longer answers get an extra CSS class so they can be drawn smaller and wrap
// onto several lines. The sizes live in styles.css (.choice, .choice.medium, .choice.long).
const MEDIUM_ANSWER = 70;    // more than 70 characters  -> "medium" size
const LONG_ANSWER = 200;     // more than 200 characters -> "long" size (same size as medium for now, see styles.css)

// Returns the extra CSS class that matches the length of an answer
const sizeClass = (len) => (len > LONG_ANSWER ? " long" : len > MEDIUM_ANSWER ? " medium" : "");

// Column of answer buttons.
//   choices : [{ text, next, effects }]  the answers of the scene
//   onPick  : called with the clicked answer (the scene then adds its points and changes scene)
//   soft    : true = hover colour is a light transparent grey instead of white
export default function Choices({ choices, onPick, soft }) {
  return (
    <div className="choices">
      {choices.map((c, i) => (
        <button key={i} className={`choice${sizeClass(c.text.length)}${soft ? " soft" : ""}`} onClick={() => onPick(c)}>
          {c.text}
        </button>
      ))}
    </div>
  );
}
