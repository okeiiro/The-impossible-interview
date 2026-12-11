// BACKGROUNDS: every image is imported here, then given a name that scenes use
// (`background: "office"` in a scene file). Vite turns each import into the file's URL.
import officePng from "../assets/backgrounds/_HR.png";
import mapPng from "../assets/backgrounds/_background2.png";
import menuPng from "../assets/backgrounds/menubg.png";
import invitationSvg from "../assets/backgrounds/Invitation.svg";
import endingGood from "../assets/backgrounds/ending-good.svg";
import endingBad from "../assets/backgrounds/ending-bad.svg";
import endingMid from "../assets/backgrounds/ending-mid.svg";
import roomPng from "../assets/backgrounds/_background1.png";
import lockPng from "../assets/backgrounds/_background3.png";
import streetPng from "../assets/backgrounds/_background4.png";

// A plain coloured background (no image needed)
const flat = (color) => () => (
  <div style={{ width: "100%", height: "100%", background: color }} />
);

// URLs of every image background. image() fills it automatically, and
// data/assets.js uses it to preload them all before the game starts.
const urls = new Set();   // a Set, so an image used twice is only loaded once

// A background built from an image file
const image = (src) => {
  urls.add(src);          // remember it for the preloader
  return () => (
    <img
      src={src}
      alt=""
      draggable={false}
      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}   // fills the stage, cropping the edges if needed
    />
  );
};

// name used in scenes -> background component
export const BACKGROUNDS = {
  menu:   image(menuPng),
  room:   image(roomPng),
  lock:   image(lockPng),
  street: image(streetPng),
  invitation:   image(invitationSvg),
  map:    image(mapPng),
  cafe:   flat("#433"),
  endgood:    image(endingGood),    // email of the "you got the job" ending
  endbad:    image(endingBad),      // email of the "worst candidate" ending
  endmid:    image(endingMid),      // email of the "someone else was better" ending

  office: image(officePng),   // ← used by background: "office"
  park:   image(mapPng),     // ← used by background: "park"
};

// Every image URL used above (BACKGROUNDS is built first, so the set is complete here)
export const BACKGROUND_URLS = [...urls];
