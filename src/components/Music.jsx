import { useEffect } from "react";
import musicUrl from "../assets/music/theme.mp3";

// The music file's URL, also used by data/assets.js to preload it
export const MUSIC_URL = musicUrl;

// Background music for the whole game: loops forever, never restarts between scenes.
// Browsers block sound until the player interacts, so it starts on the first click
// or key press (the "Start" button on the first menu).
export default function Music({ volume = 0.4 }) {   // volume: 0 (silent) to 1 (full)
  useEffect(() => {
    const audio = new Audio(musicUrl);   // the audio player (not shown on screen)
    audio.loop = true;                   // start again when the song ends
    audio.volume = volume;

    // stop listening for clicks once the music is playing
    const stop = () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    // try to play; if the browser refuses, we simply try again on the next click
    const start = () => {
      audio.play().then(stop).catch(() => {});
    };
    window.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);

    // cleanup when the component goes away: stop listening and pause
    return () => { stop(); audio.pause(); };
  }, [volume]);

  return null;   // draws nothing
}
