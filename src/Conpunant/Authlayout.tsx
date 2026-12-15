import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useOutlet } from "react-router-dom";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "framer-motion";
import { Sparkles } from "lucide-react";
// three.js is heavy: the scene loads only on the auth screens, never with the feed.
const AuroraScene = lazy(() => import("./AuroraScene"));

const copy = {
  login: {
    title: "Pick up where you left off.",
    text: "Your feed and your people are right where you left them.",
  },
  signup: {
    title: "Start your own corner.",
    text: "Create an account in under a minute and share your first post.",
  },
};

const tabs = [
  { to: "/login", label: "Sign in" },
  { to: "/signup", label: "Create account" },
];

// Directional cross-fade: the incoming form slides in from the side the
// switch moved toward, the outgoing one leaves the other way.
const ease = [0.22, 0.61, 0.36, 1] as const;
const slide: Variants = {
  enter: (d: number) => ({ opacity: 0, x: d * 18 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.32, ease } },
  exit: (d: number) => ({ opacity: 0, x: d * -18, transition: { duration: 0.22, ease } }),
};

// Keeps the old page rendered while it animates out
function Frozen({ children }: { children: ReactNode }) {
  const [kept] = useState(children);
  return <>{kept}</>;
}

type AuthLayoutProps = {
  // Preview-only switch so both treatments can be compared side by side. The
  // app always renders the bold one.
  panel?: "bold" | "quiet";
};

export default function AuthLayout({ panel = "bold" }: AuthLayoutProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const outlet = useOutlet();
  const isSignup = pathname.startsWith("/signup");
  const dir = isSignup ? 1 : -1;
  const c = isSignup ? copy.signup : copy.login;

  // The two forms are different heights, so the card would jump mid-swap.
  // Measure the incoming form and animate the card height with it.
  const swapRef = useRef<HTMLDivElement | null>(null);
  const [swapHeight, setSwapHeight] = useState<number | undefined>(undefined);

  // One scene at a time: the two panels are separate DOM nodes, and two WebGL
  // contexts would burn frames for a canvas nobody can see.
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(query.matches);
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useLayoutEffect(() => {
    const wrap = swapRef.current;
    if (!wrap) return;
    const layers = () => Array.from(wrap.querySelectorAll<HTMLElement>(".auth-swap-layer"));
    const measure = () => {
      const all = layers();
      const incoming = all[all.length - 1];
      if (incoming) setSwapHeight(incoming.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    const watch = () => layers().forEach((l) => ro.observe(l));
    watch();
    const mo = new MutationObserver(() => {
      measure();
      watch();
    });
    mo.observe(wrap, { childList: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh items-center justify-center px-4 py-10">
        <div className="surface grid w-full max-w-[980px] overflow-hidden rounded-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <aside className={`auth-panel auth-panel--mobile auth-panel--${panel} relative flex flex-col justify-between overflow-hidden px-5 pb-6 pt-4 text-white lg:hidden`}>
            {!wide && (
              <Suspense fallback={null}>
                <AuroraScene variant="panel" bold={panel === "bold"} />
              </Suspense>
            )}
            <span aria-hidden className="auth-deco auth-panel-arcs" />
            <span aria-hidden className="auth-deco auth-panel-grain" />
            <span aria-hidden className="auth-deco auth-panel-scrim" />
            <Link to="/" className="auth-panel-top flex items-center gap-2.5">
              <span className="auth-brand-chip grid h-9 w-9 place-items-center rounded-xl">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-display text-lg">Connect</span>
            </Link>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <h2 className="auth-panel-title font-display text-xl leading-tight">{c.title}</h2>
                <p className="mt-1 text-sm text-white/80">{c.text}</p>
              </motion.div>
            </AnimatePresence>
          </aside>
          {/* Brand panel */}
          <aside className={`auth-panel auth-panel--${panel} relative hidden flex-col justify-between gap-10 overflow-hidden p-10 text-white lg:flex`}>
            {wide && (
              <Suspense fallback={null}>
                <AuroraScene variant="panel" bold={panel === "bold"} />
              </Suspense>
            )}
            <span aria-hidden className="auth-deco auth-panel-arcs" />
            <span aria-hidden className="auth-deco auth-panel-grain" />
            <span aria-hidden className="auth-deco auth-panel-scrim" />
            <Link to="/" className="auth-panel-top flex items-center gap-3">
              <span className="auth-brand-chip grid h-10 w-10 place-items-center rounded-xl">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-xl">Connect</span>
            </Link>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
              >
                <h1 className="auth-panel-title font-display text-3xl leading-tight">{c.title}</h1>
                <p className="mt-3 max-w-xs text-base leading-relaxed text-white/85">{c.text}</p>
              </motion.div>
            </AnimatePresence>

            <p className="auth-panel-foot text-sm text-white/75">Posts, comments, likes and follows — one calm feed.</p>
          </aside>

          {/* Form panel */}
          <section className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
            <div className="mx-auto w-full max-w-[380px]">
              <div className="auth-tabs mb-7" role="tablist" aria-label="Sign in or create an account">
                <span
                  aria-hidden="true"
                  className="auth-tabs-indicator"
                  style={{ transform: `translateX(${dir > 0 ? 100 : 0}%)` }}
                />
                {tabs.map((t) => {
                  const active = pathname.startsWith(t.to);
                  return (
                    <Link
                      key={t.to}
                      to={t.to}
                      role="tab"
                      aria-selected={active}
                      aria-current={active ? "page" : undefined}
                      className={`auth-tab ${active ? "is-active" : ""}`}
                      id={`auth-tab-${t.to.slice(1)}`}
                      onKeyDown={(e) => {
                        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                        e.preventDefault();
                        const other = tabs.find((x) => x.to !== t.to);
                        if (!other) return;
                        navigate(other.to);
                        // keep keyboard focus on the tab that is now selected
                        requestAnimationFrame(() => {
                          document.getElementById(`auth-tab-${other.to.slice(1)}`)?.focus();
                        });
                      }}
                    >
                      <span className="relative">{t.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div
                ref={swapRef}
                className="auth-swap"
                style={swapHeight ? { height: swapHeight } : undefined}
              >
                <AnimatePresence initial={false} custom={dir}>
                  <motion.div
                    key={pathname}
                    custom={dir}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="auth-swap-layer"
                  >
                    <Frozen>{outlet}</Frozen>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </section>
        </div>
      </div>
    </MotionConfig>
  );
}
