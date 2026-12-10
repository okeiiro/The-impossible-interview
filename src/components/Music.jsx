import { useEffect } from "react";
import musicUrl from "../assets/music/theme.mp3";

// Background music for the whole game: loops forever, never restarts between scenes.
// Browsers block sound until the player interacts, so it starts on the first click
// or key press (the "Start" button on the first menu).
export default function Music({ volume = 0.4 }) {   // volume: 0 (silent) to 1 (full)
  useEffect(() => {
    const audio = new Audio(musicUrl);
    audio.loop = true;
    audio.volume = volume;

    const stop = () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    const start = () => {
      audio.play().then(stop).catch(() => {});   // if the browser refuses, try again on the next click
    };
    window.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);

    return () => { stop(); audio.pause(); };
  }, [volume]);

  return null;   // draws nothing
}
