// Standalone build of the sign-in and sign-up screens, so the aurora treatment
// can be reviewed on its own URL before anything changes the live app.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import AuthLayout from "./Conpunant/Authlayout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { TokenContextProvider } from "./Context/TokenContext";

// Preview-only switch: the app always renders the bold panel, this lets both
// treatments sit next to each other for comparison.
const panel = new URLSearchParams(window.location.search).get("panel") === "quiet" ? "quiet" : "bold";

const router = createMemoryRouter(
  [
    {
      element: <AuthLayout panel={panel} />,
      children: [
        { path: "/login", element: <Login /> },
        { path: "/signup", element: <Signup /> },
      ],
    },
  ],
  { initialEntries: ["/login"] },
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TokenContextProvider>
      <RouterProvider router={router} />
      <div
        style={{
          position: "fixed",
          left: 12,
          bottom: 12,
          zIndex: 60,
          display: "flex",
          gap: 4,
          padding: 4,
          borderRadius: 999,
          background: "rgba(0,0,0,0.72)",
          font: "12px/1 system-ui, sans-serif",
        }}
      >
        {(["bold", "quiet"] as const).map((key) => (
          <a
            key={key}
            href={`?panel=${key}`}
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              color: panel === key ? "#0a0709" : "#fff",
              background: panel === key ? "#ff8f87" : "transparent",
              textDecoration: "none",
              textTransform: "capitalize",
            }}
          >
            {key}
          </a>
        ))}
      </div>
    </TokenContextProvider>
  </StrictMode>,
);
