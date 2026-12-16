import { createBrowserRouter, createHashRouter, RouterProvider } from "react-router-dom";
import Signup from "./pages/Signup";
import Layout from "./pages/Layout";
import Login from "./pages/Login";
import { TokenContextProvider } from "./Context/TokenContext";
import { UserContextProvider } from "./Context/UserContext";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import AuthProtect from "./protectedRouts/AuthProtect";
import LoginProtect from "./protectedRouts/LoginProtect";
import AuthLayout from "./Conpunant/Authlayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import GetSingelPost from "./Conpunant/GetSingelPost";
import NotFound from "./pages/NotFound";
import UserProfile from "./pages/UserProfile";
import Bookmarks from "./pages/Bookmarks";
import Notifications from "./pages/Notifications";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import { Toaster } from "react-hot-toast";


const queryClient = new QueryClient();

// The router base comes from the build (vite.config.ts), so the same bundle
// works at the domain root and under /Social-madia-app/ on GitHub Pages.
const base = import.meta.env.BASE_URL;
// The preview build is served from a subfolder, so it pins the router base
// independently of where the assets are fetched from.
const basename =
  import.meta.env.VITE_ROUTER_BASE ?? (base === "/" ? "/" : base.replace(/\/+$/, ""));

// The preview build is a static file, so it routes on the hash; the app itself
// routes on the path.
const makeRouter = import.meta.env.VITE_HASH_ROUTER ? createHashRouter : createBrowserRouter;
const routerOptions = import.meta.env.VITE_HASH_ROUTER ? {} : { basename };

const router = makeRouter(
  [
    {
      path: "",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <AuthProtect>
              <Home />
            </AuthProtect>
          ),
        },
        {
          path: "profile",
          element: (
            <AuthProtect>
              <Profile />
            </AuthProtect>
          ),
        },
        {
          path: "users/:id",
          element: (
            <AuthProtect>
              <UserProfile />
            </AuthProtect>
          ),
        },
        {
          path: "bookmarks",
          element: (
            <AuthProtect>
              <Bookmarks />
            </AuthProtect>
          ),
        },
        {
          path: "notifications",
          element: (
            <AuthProtect>
              <Notifications />
            </AuthProtect>
          ),
        },
        {
          path: "getsinglePost/:id",
          element: (
            <AuthProtect>
              <GetSingelPost />
            </AuthProtect>
          ),
        },
        { path: "terms", element: <Terms /> },
        { path: "privacy", element: <Privacy /> },

        // Login and Signup share AuthLayout so the switch between them animates.
        {
          element: (
            <LoginProtect>
              <AuthLayout />
            </LoginProtect>
          ),
          children: [
            { path: "login", element: <Login /> },
            { path: "signup", element: <Signup /> },
          ],
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ],
  routerOptions,
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TokenContextProvider>
        <UserContextProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "var(--surface)",
                color: "var(--ink)",
                border: "1px solid var(--line)",
                borderRadius: "var(--r-md)",
                fontSize: "0.875rem",
              },
            }}
          />
          <RouterProvider router={router} />
        </UserContextProvider>
      </TokenContextProvider>
    </QueryClientProvider>
  );
}
export default App;
