import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./i18n";
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/service-worker.js");
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
