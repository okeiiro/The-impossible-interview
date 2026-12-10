import React from "react";
import ReactDOM from "react-dom/client";
import Game from "./Game";
import "./styles.css";
import "@fontsource/playfair-display";            // regular (400)
import "@fontsource/nunito/800.css";            // regular (400)
import "@fontsource/source-serif-4/800.css";            // regular (400)

ReactDOM.createRoot(document.getElementById("root")).render(<Game />);
