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

const flat = (color) => () => (
  <div style={{ width: "100%", height: "100%", background: color }} />
);

// A background built from an image file
const image = (src) => () => (
  <img
    src={src}
    alt=""
    draggable={false}
    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
  />
);

export const BACKGROUNDS = {
  menu:   image(menuPng),
  room:   image(roomPng),
  lock:   image(lockPng),
  street: image(streetPng),
  invitation:   image(invitationSvg),
  map:    image(mapPng),
  cafe:   flat("#433"),
  endgood:    image(endingGood),
  endbad:    image(endingBad),
  endmid:    image(endingMid),

  office: image(officePng),   // ← used by background: "office"
  park:   image(mapPng),     // ← used by background: "park"
};