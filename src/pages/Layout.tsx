import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

// The auth screens own the whole viewport, so they render without the app chrome.
const BARE = ["/login", "/signup"];

export default function Layout() {
  const { pathname } = useLocation();
  const bare = BARE.some((path) => pathname === path || pathname.endsWith(path));

  if (bare) {
    return (
      <main className="min-h-dvh">
        <div className="page-in" key={pathname}>
          <Outlet />
        </div>
      </main>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      {/* pb clears the mobile tab bar */}
      <main className="flex-1 pb-24 md:pb-10">
        {/* keyed on the path so each route fades in; CSS drops it for reduced motion */}
        <div className="page-in" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
