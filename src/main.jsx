// ENTRY POINT: mounts the <Game /> component into <div id="root"> (see index.html).
import React from "react";
import ReactDOM from "react-dom/client";
import Game from "./Game";
import "./styles.css";                        // all the game's styling

// Fonts bundled with the game (npm @fontsource packages), so nothing is
// downloaded from Google at play time. Each import loads one weight.
import "@fontsource/playfair-display";        // regular (400)
import "@fontsource/nunito/800.css";          // extra bold (800): menu + ending titles
import "@fontsource/source-serif-4/800.css";  // extra bold (800): chatbot name

// Draw the game inside the page
ReactDOM.createRoot(document.getElementById("root")).render(<Game />);
