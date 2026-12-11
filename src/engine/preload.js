import { useEffect, useState } from "react";

/* PRELOADING
   Downloads every image, the music and the fonts BEFORE the game starts, so that
   nothing pops in late once the game is live (important on Vercel, where each
   file is a separate download). Nothing here ever blocks the game forever:
   a missing file counts as "done", and a global timeout lets the game start anyway. */

const TIMEOUT_MS = 20000;   // start the game after 20 s even if something is still loading
const FINISH_DELAY_MS = 300; // short pause so the bar visibly reaches 100% before Start appears

// ---------- the three kinds of loading jobs ----------

// Loads an image (png / svg) and waits until the browser has decoded it
const loadImage = (url) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => (img.decode ? img.decode().catch(() => {}).then(resolve) : resolve());
    img.onerror = resolve;          // a missing file must never block the game
    img.src = url;
  });

// Downloads a whole file (the music) into the browser cache
const loadFile = (url) => fetch(url).then((r) => r.blob()).catch(() => {});

// Asks the browser to load a font, e.g. '800 1em "Nunito"'
const loadFont = (spec) =>
  document.fonts ? document.fonts.load(spec).catch(() => {}) : Promise.resolve();

// ---------- task builders (used in data/assets.js) ----------
// A task is { weight, run }: `weight` = how much of the bar it fills when done
// (a big file weighs more), `run` = the function that does the loading.
export const imageTask = (url) => ({ weight: 1, run: () => loadImage(url) });
export const fileTask = (url, weight = 1) => ({ weight, run: () => loadFile(url) });
export const fontTask = (spec) => ({ weight: 1, run: () => loadFont(spec) });

/* usePreload(tasks) -> { progress, ready }
   progress : 0 to 1 (share of the total weight already loaded)
   ready    : true once everything is loaded (or the timeout was reached) */
export function usePreload(tasks) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;                                         // set when the component goes away
    const total = tasks.reduce((sum, t) => sum + t.weight, 0) || 1; // total weight of all the tasks
    let done = 0;                                                  // weight loaded so far

    // Mark the loading as finished (bar at 100%, Start button appears)
    const finish = () => {
      if (cancelled) return;
      setProgress(1);
      setReady(true);
    };

    const safety = setTimeout(finish, TIMEOUT_MS);   // never wait forever

    // Run every task at the same time and move the bar each time one finishes
    Promise.all(
      tasks.map((t) =>
        t.run().then(() => {
          done += t.weight;
          if (!cancelled) setProgress(done / total);
        })
      )
    ).then(() => setTimeout(finish, FINISH_DELAY_MS));

    // Cleanup if the component is removed while still loading
    return () => { cancelled = true; clearTimeout(safety); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps  (runs once, at startup)

  return { progress, ready };
}
