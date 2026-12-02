/* BACKGROUNDS
   A background is just a React component. Put anything in here:
   a CSS gradient, an <img>, an inline <svg> drawing, a <canvas>...
   Scenes refer to them by name (see "background" in the scene files). */
const flat = (color) => () => (
  <div style={{ width: "100%", height: "100%", background: color }} />
);

export const BACKGROUNDS = {
  menu: flat("#334"),
  menu2: flat("#334"),
  map:  flat("#343"),
  Office: flat("#433"),
  park: flat("#344"),
  end:  flat("#222"),

  // Example of a drawn SVG background (uncomment to try):
  // sunset: () => (
  //   <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%" }}>
  //     <rect width="160" height="90" fill="orange" />
  //     <circle cx="80" cy="60" r="20" fill="yellow" />
  //   </svg>
  // ),
};
