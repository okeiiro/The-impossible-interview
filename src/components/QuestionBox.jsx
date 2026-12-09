// The question / prompt text box.
//   small  = smaller text (long narration), bottom = placed under the picture
// Long questions (> 150 characters) automatically get a smaller font and wrap on several lines.
export default function QuestionBox({ children, small, bottom }) {
  const long = !small && typeof children === "string" && children.length > 150;
  return (
    <div className={`question${small ? " small" : ""}${long ? " medium" : ""}${bottom ? " bottom" : ""}`}>
      {children}
    </div>
  );
}
