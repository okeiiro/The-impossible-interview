// The question / prompt text box.
//   small  = narration text size (map prompts, intro texts)
//   bottom = placed under the picture instead of at the top
// Long questions (> 150 characters) automatically get the "medium" font and wrap on several lines.
// Note: "small" and "medium" now share the same size (see styles.css), so no text is hard to read.
export default function QuestionBox({ children, small, bottom }) {
  // only plain-text children can be measured
  const long = !small && typeof children === "string" && children.length > 150;
  return (
    <div className={`question${small ? " small" : ""}${long ? " medium" : ""}${bottom ? " bottom" : ""}`}>
      {children}
    </div>
  );
}
