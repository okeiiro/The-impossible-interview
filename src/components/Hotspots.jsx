// CLICKABLE AREAS of a map scene (x / y / w / h are percentages of the stage).
// A hotspot with `arrow: "left" | "right"` is drawn as a blue arrow (no text);
// `label` is then only used for screen readers, unless `showLabel: true` is set,
// in which case the label is permanently written under the arrow.
// Every arrow gets the same hover animation (see .hotspot .arrow in styles.css).

// The arrow drawing. --flip mirrors it for "left" (CSS reads it in styles.css).
const Arrow = ({ dir }) => (
  <svg className="arrow" viewBox="0 0 100 100" style={{ "--flip": dir === "left" ? -1 : 1 }}>
    <path d="M12 38 H52 V16 L90 50 L52 84 V62 H12 Z" />
  </svg>
);

// hotspots : [{ label, arrow, showLabel, x, y, w, h, next }]
// onPick   : called with the clicked hotspot (the scene then changes to its `next`)
export default function Hotspots({ hotspots, onPick }) {
  return (
    <div className="layer layer-hotspots">
      {hotspots.map((h, i) => (
        <div
          key={i}
          className={`hotspot${h.arrow ? " has-arrow" : ""}`}
          role="button"
          aria-label={h.label}
          onClick={() => onPick(h)}
          style={{ left: h.x + "%", top: h.y + "%", width: h.w + "%", height: h.h + "%" }}   // position + size on the stage
        >
          {/* an arrow, or (without `arrow`) a dashed box containing the label */}
          {h.arrow ? <Arrow dir={h.arrow} /> : h.label}
          {/* optional name permanently written under the arrow */}
          {h.arrow && h.showLabel && (
            <span className="arrow-label">{h.label}</span>
          )}
        </div>
      ))}
    </div>
  );
}
