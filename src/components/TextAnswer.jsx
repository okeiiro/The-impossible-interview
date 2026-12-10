import { useState } from "react";

// Text box + submit button. Calls onSubmit(text) when clicked or Enter is pressed.
// `extra` = optional extra buttons next to it: [{ text, next, effects }] -> onPick(button)
// `buttonText` = label of the submit button (default "OK")
// `soft` = hover turns light transparent grey instead of white
export default function TextAnswer({ placeholder, onSubmit, extra = [], onPick, buttonText = "OK", soft }) {
  const [text, setText] = useState("");
  const submit = () => { if (text.trim()) onSubmit(text); };
  return (
    <div className="choices" style={{ flexDirection: "row" }}>
      <input
        className={`choice${soft ? " soft" : ""}`}
        style={{ flex: 1, pointerEvents: "auto" }}
        autoFocus
        value={text}
        placeholder={placeholder || "Type your answer..."}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
      />
      <button className={`choice${soft ? " soft" : ""}`} onClick={submit}>{buttonText}</button>
      {extra.map((b, i) => (
        <button key={i} className="choice" onClick={() => onPick(b)}>{b.text}</button>
      ))}
    </div>
  );
}
