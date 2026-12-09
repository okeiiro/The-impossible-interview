// Scrollable black-on-white "document" (used for the job offer on the name scene).
// Lines written fully in CAPITALS (headings) are shown in bold.
export default function DocPanel({ text }) {
  const lines = String(text).split("\n");
  return (
    <div className="doc-panel">
      {lines.map((line, i) => {
        const isHeading = /[A-Z]/.test(line) && line === line.toUpperCase() && !line.startsWith("•");
        return (
          <div key={i} className={isHeading ? "doc-heading" : "doc-line"}>
            {line || " "}
          </div>
        );
      })}
    </div>
  );
}
