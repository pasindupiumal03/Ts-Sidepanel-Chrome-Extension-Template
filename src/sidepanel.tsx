import React from "react";
import { createRoot } from "react-dom/client";
import Popup from "./popup/Popup";
import "./index.css";

const root = createRoot(document.getElementById("sidepanel-target"));
root.render(
    <Popup />
);
