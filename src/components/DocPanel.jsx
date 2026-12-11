// DOCUMENT PANEL: a scrollable black-on-white "paper" (used for the job offer on the name scene).
// Lines written fully in CAPITALS (headings) are shown in bold.
export default function DocPanel({ text }) {
  const lines = String(text).split("\n");   // one <div> per line of the text
  return (
    <div className="doc-panel">
      {lines.map((line, i) => {
        // a heading = contains a capital letter, is entirely in capitals, and is not a "•" bullet
        const isHeading = /[A-Z]/.test(line) && line === line.toUpperCase() && !line.startsWith("•");
        return (
          <div key={i} className={isHeading ? "doc-heading" : "doc-line"}>
            {line || " "}   {/* a space keeps empty lines from collapsing */}
          </div>
        );
      })}
    </div>
  );
}
