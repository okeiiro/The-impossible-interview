// Answers longer than these are drawn smaller and wrap onto several lines
const MEDIUM_ANSWER = 70;
const LONG_ANSWER = 200;

const sizeClass = (len) => (len > LONG_ANSWER ? " long" : len > MEDIUM_ANSWER ? " medium" : "");

// Row of answer buttons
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
