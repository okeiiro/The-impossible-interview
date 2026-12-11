/* ASSETS TO PRELOAD
   Everything listed here is downloaded while the loading bar of the first menu
   scene fills up (see engine/preload.js). To preload one more file, add a task. */
import { BACKGROUND_URLS } from "./backgrounds";                  // every background image (collected automatically)
import { MUSIC_URL } from "../components/Music";                   // the theme music
import { imageTask, fileTask, fontTask } from "../engine/preload";

// The fonts imported in main.jsx, written as CSS font shorthand: 'weight size "family"'
const FONTS = [
  '400 1em "Playfair Display"',
  '800 1em "Nunito"',
  '800 1em "Source Serif 4"',
];

export const PRELOAD_TASKS = [
  ...BACKGROUND_URLS.map(imageTask),   // one task per background image
  fileTask(MUSIC_URL, 4),              // the mp3 is big, so it counts as 4 on the bar
  ...FONTS.map(fontTask),              // one task per font
];
