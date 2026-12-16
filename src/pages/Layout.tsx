import { Outlet, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";

// The auth screens own the whole viewport, so they render without the app chrome.
const BARE = ["/login", "/signup"];

export default function Layout() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const bare = BARE.some((path) => pathname === path || pathname.endsWith(path));

  if (bare) {
    // The auth screens animate their own panel swap, so no page-in here:
    // two fades at once made the switch look like a flash.
    return (
      <main className="min-h-dvh">
        <Outlet />
      </main>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      {/* pb clears the mobile tab bar */}
      <main className="flex-1 pb-24 md:pb-10">
        {/* Each route lifts and sharpens into place: the blur keeps the swap
            from reading as a hard cut without moving the whole page far. */}
        <motion.div
          key={pathname}
          initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
