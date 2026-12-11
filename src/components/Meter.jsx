import { useEffect, useState } from "react";
import { MAX_POINTS } from "../data/routing";   // the highest possible total (the bar is full at +/- this)

/* POINTS METER (vertical, left of the screen)
   The bar grows UP from the middle line when you are positive (pink) and DOWN
   when you are negative (grey). When it appears it slides from the previous
   total to the new one and shows a ▲ +N / ▼ -N badge for a moment.
     points : the player's current total
     delta  : points gained / lost by the answer just given (0 on the first question) */
export default function Meter({ points, delta }) {
  const before = points - (delta || 0);                // total before the last answer
  const [value, setValue] = useState(before);          // what the bar currently shows
  const [badge, setBadge] = useState(!!delta);         // is the +N / -N badge visible?

  useEffect(() => {
    const a = setTimeout(() => setValue(points), 60);  // start the slide to the new total
    const b = setTimeout(() => setBadge(false), 2200); // hide the badge after 2.2 s
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [points]);

  // keep the value between -MAX_POINTS and +MAX_POINTS so the bar never overflows
  const clamp = (v) => Math.max(-MAX_POINTS, Math.min(MAX_POINTS, v));
  const pct = (Math.abs(clamp(value)) / MAX_POINTS) * 50;   // % of the track (half = full)
  const up = value >= 0;                                    // positive = grows up, negative = grows down
  const markY = 50 - (clamp(value) / MAX_POINTS) * 50;      // where the badge sits (% from top)

  return (
    <div className="meter" aria-label={`Points: ${points}`}>
      {/* the number on top, with a + sign when positive */}
      <div className="meter-value">{points > 0 ? "+" : ""}{points}</div>
      <div className="meter-track">
        <div className="meter-zero" />   {/* the middle line = 0 points */}
        {/* the coloured bar: anchored to the middle line, up or down */}
        <div
          className={`meter-fill ${up ? "up" : "down"}`}
          style={up ? { bottom: "50%", height: pct + "%" } : { top: "50%", height: pct + "%" }}
        />
        {/* temporary badge showing the points of the last answer */}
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
