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

const router = createMemoryRouter(
  [
    {
      element: <AuthLayout />,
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
    </TokenContextProvider>
  </StrictMode>,
);
