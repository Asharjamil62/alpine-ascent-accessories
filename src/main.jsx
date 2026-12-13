import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Put the App component inside the <div id="root"> from index.html
createRoot(document.getElementById("root")).render(<App />);
