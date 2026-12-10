import { useState, type ReactNode } from "react";
import { Link, useLocation, useOutlet } from "react-router-dom";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "framer-motion";
import { Sparkles } from "lucide-react";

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

const slide: Variants = {
  enter: (d: number) => ({ opacity: 0, x: d * 24 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -24 }),
};

// Keeps the old page rendered while it animates out
function Frozen({ children }: { children: ReactNode }) {
  const [kept] = useState(children);
  return <>{kept}</>;
}

export default function AuthLayout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const isSignup = pathname.startsWith("/signup");
  const dir = isSignup ? 1 : -1;
  const c = isSignup ? copy.signup : copy.login;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh items-center justify-center px-4 py-10">
        <div className="surface grid w-full max-w-[980px] overflow-hidden rounded-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* Brand panel */}
          <aside className="auth-panel relative hidden flex-col justify-between gap-10 overflow-hidden p-10 text-white lg:flex">
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25">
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
                <h1 className="font-display text-3xl leading-tight">{c.title}</h1>
                <p className="mt-3 max-w-xs text-base leading-relaxed text-white/80">{c.text}</p>
              </motion.div>
            </AnimatePresence>

            <p className="text-sm text-white/70">Posts, comments, likes and follows — one calm feed.</p>
          </aside>

          {/* Form panel */}
          <section className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
            <div className="mx-auto w-full max-w-[380px]">
              <div className="mb-7 grid grid-cols-2 rounded-xl bg-soft p-1 text-sm font-semibold">
                {tabs.map((t) => {
                  const active = pathname.startsWith(t.to);
                  return (
                    <Link
                      key={t.to}
                      to={t.to}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-lg py-2 text-center transition-colors ${
                        active ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="auth-pill"
                          className="absolute inset-0 rounded-lg bg-[var(--surface)] shadow-sm"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative">{t.label}</span>
                    </Link>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                  key={pathname}
                  custom={dir}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  <Frozen>{outlet}</Frozen>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </div>
      </div>
    </MotionConfig>
  );
}
