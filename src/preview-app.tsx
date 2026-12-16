import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { api } from "./api/client";
import { mockAdapter } from "./preview-mock";

// Preview build: a stand-in token and a mock backend, so the real screens run
// without an account. Nothing in this file is part of the shipped app.
localStorage.setItem("token", "preview-token");
api.defaults.adapter = mockAdapter;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
