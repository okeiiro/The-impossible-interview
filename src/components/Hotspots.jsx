// Clickable areas on a map scene (x / y / w / h are percentages of the stage).
// A hotspot with `arrow: "left" | "right"` is drawn as a blue arrow (no text);
// `label` is then only used for screen readers.
const Arrow = ({ dir }) => (
  <svg className="arrow" viewBox="0 0 100 100" style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M12 38 H52 V16 L90 50 L52 84 V62 H12 Z" />
  </svg>
);

export default function Hotspots({ hotspots, onPick }) {
  return (
    <div className="layer layer-hotspots">
      {hotspots.map((h, i) => (
        <div
          key={i}
          className={`hotspot${h.arrow ? " has-arrow" : ""}`}
          role="button"
          aria-label={h.label}
          title={h.label}
          onClick={() => onPick(h)}
          style={{ left: h.x + "%", top: h.y + "%", width: h.w + "%", height: h.h + "%" }}
        >
          {h.arrow ? <Arrow dir={h.arrow} /> : h.label}
        </div>
      ))}
    </div>
  );
}
