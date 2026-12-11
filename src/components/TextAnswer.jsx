import { useState } from "react";

// TEXT INPUT + SUBMIT BUTTON. Calls onSubmit(text) when the button is clicked or Enter is pressed.
//   placeholder : grey hint inside the empty input
//   onSubmit    : receives what the player typed
//   extra       : optional extra buttons next to it: [{ text, next, effects }] -> onPick(button)
//   buttonText  : label of the submit button (default "OK")
//   soft        : hover turns light transparent grey instead of white
export default function TextAnswer({ placeholder, onSubmit, extra = [], onPick, buttonText = "OK", soft }) {
  const [text, setText] = useState("");                        // what is typed so far
  const submit = () => { if (text.trim()) onSubmit(text); };   // ignore empty answers
  return (
    <div className="choices" style={{ flexDirection: "row" }}>
      <input
        className={`choice${soft ? " soft" : ""}`}
        style={{ flex: 1, pointerEvents: "auto" }}   // fills the row and stays clickable
        autoFocus                                     // the player can type right away
        value={text}
        placeholder={placeholder || "Type your answer..."}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}   // Enter = click the button
      />
      <button className={`choice${soft ? " soft" : ""}`} onClick={submit}>{buttonText}</button>
      {/* extra buttons (e.g. "I Don't Know") */}
      {extra.map((b, i) => (
        <button key={i} className="choice" onClick={() => onPick(b)}>{b.text}</button>
      ))}
    </div>
  );
}
