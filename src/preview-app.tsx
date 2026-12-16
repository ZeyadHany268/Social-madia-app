import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import axios from "axios";
import { api } from "./api/client";
import { mockAdapter } from "./preview-mock";

// Preview build: a stand-in token and a mock backend, so the real screens run
// without an account. Nothing in this file is part of the shipped app.
// ?noauth=1 opens the auth screens instead of a signed-in session.
if (location.search.includes("noauth")) localStorage.removeItem("token");
else localStorage.setItem("token", "preview-token");
api.defaults.adapter = mockAdapter;
// The auth screens post through the bare axios instance, not the app client.
axios.defaults.adapter = mockAdapter;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
