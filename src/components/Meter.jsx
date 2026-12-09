import { useEffect, useState } from "react";
import { MAX_POINTS } from "../data/routing";

/* POINTS METER (vertical, left of the screen)
   The bar grows UP from the middle line when you are positive (green) and DOWN
   when you are negative (red). When it mounts it slides from the previous
   total to the new one and shows a ▲ +N / ▼ -N badge for a moment. */
export default function Meter({ points, delta }) {
  const before = points - (delta || 0);
  const [value, setValue] = useState(before);          // what the bar currently shows
  const [badge, setBadge] = useState(!!delta);

  useEffect(() => {
    const a = setTimeout(() => setValue(points), 60);  // start the slide
    const b = setTimeout(() => setBadge(false), 2200);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [points]);

  const clamp = (v) => Math.max(-MAX_POINTS, Math.min(MAX_POINTS, v));
  const pct = (Math.abs(clamp(value)) / MAX_POINTS) * 50;   // % of the track (half = full)
  const up = value >= 0;
  const markY = 50 - (clamp(value) / MAX_POINTS) * 50;      // where the badge sits (% from top)

  return (
    <div className="meter" aria-label={`Points: ${points}`}>
      <div className="meter-value">{points > 0 ? "+" : ""}{points}</div>
      <div className="meter-track">
        <div className="meter-zero" />
        <div
          className={`meter-fill ${up ? "up" : "down"}`}
          style={up ? { bottom: "50%", height: pct + "%" } : { top: "50%", height: pct + "%" }}
        />
        {badge && delta !== 0 && (
          <div className={`meter-badge ${delta > 0 ? "up" : "down"}`} style={{ top: markY + "%" }}>
            {delta > 0 ? "▲ +" : "▼ "}{delta}
          </div>
        )}
      </div>
      <div className="meter-label">PTS</div>
    </div>
  );
}
