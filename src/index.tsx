import React from "react";
import ReactDOM from "react-dom/client"; // ✅ correct import
import App from "./App";
import "./index.css"; // ✅ brings in Tailwind

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
