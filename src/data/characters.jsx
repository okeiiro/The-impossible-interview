/* CHARACTERS (optional sprites layer)
   Components you can show in a scene via `characters: [{ id, x, y, w, h }]`.
   Replace the placeholder box with an <img src="..."> later.
   x / y / w / h are percentages of the stage (position and size). */
export const CHARACTERS = {
  // placeholder interviewer: a bouncing pink box (no scene uses it for now)
  interviewer: ({ x = 60, y = 20, w = 20, h = 70 }) => (
    <div
      className="anim-bounce"   // the little up and down animation from styles.css
      style={{
        position: "absolute", left: x + "%", top: y + "%", width: w + "%", height: h + "%",
        background: "rgba(255,200,200,.4)", border: "1px solid #fff8",
      }}
    />
  ),
};
