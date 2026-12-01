import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import App from "./App.jsx";

createRoot(document.querySelector("#root")).render(
  <HashRouter>
    <App />
  </HashRouter>
);