// Standalone build of the contact page, so the design can be reviewed on its own
// URL before anything changes the live app. Not part of the app bundle.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import "./index.css";
import Contact from "./pages/Contact";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MemoryRouter>
      <Contact />
    </MemoryRouter>
  </StrictMode>,
);
