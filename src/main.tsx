import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "./styles/games.css";
import { GamesApp } from "./components/GamesApp";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <GamesApp />
  </React.StrictMode>,
);
