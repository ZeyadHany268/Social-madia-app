import { Link, NavLink, useNavigate } from "react-router-dom";
import { Sparkles, LogOut, Home, Bookmark, Bell, UserRound, LogIn, UserPlus } from "lucide-react";
import { useContext, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { TokenContext } from "../Context/TokenContext";
import { useUser } from "../Context/UserContext";
import { getUnreadCount } from "../api/notifications";
import { numberFrom } from "../api/parse";
import ThemeToggle from "./../Conpunant/Themetoggle";
import Avatar from "../Conpunant/Avatar";
import Modal from "../Conpunant/Modal";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/bookmarks", label: "Saved", icon: Bookmark },
  { to: "/notifications", label: "Alerts", icon: Bell },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export function useUnreadCount() {
  const { token } = useContext(TokenContext);
  const { data } = useQuery({
    queryKey: ["unreadCount", token],
    queryFn: getUnreadCount,
    enabled: !!token,
    refetchInterval: 60_000,
    select: (res) => numberFrom(res, ["count", "unreadCount", "unread"]),
  });
  return data ?? 0;
}

export default function Navbar() {
  const { token, setToken } = useContext(TokenContext);
  const { user } = useUser();
  const unread = useUnreadCount();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [logoutOpen, setLogoutOpen] = useState(false);

  function handleLogout() {
    setLogoutOpen(false);
    localStorage.removeItem("token");
    setToken(null);
    queryClient.clear();
    navigate("/login");
  }

  return (
    <>
      <header className="glass sticky top-0 z-50 border-b border-line">
        <div className="shell flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Connect home">
            <span className="bg-brand-gradient grid h-9 w-9 place-items-center rounded-xl text-white">
              <Sparkles className="h-[18px] w-[18px]" />
            </span>
            <span className="font-display text-lg text-ink">Connect</span>
          </Link>

          {token && (
            <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive ? "bg-brand-soft text-brand" : "text-muted hover:bg-soft hover:text-ink"
                    }`
                  }
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {label}
                  {to === "/notifications" && unread > 0 && (
                    <span className="ml-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--like)] px-1.5 text-xs font-bold text-white">
                      {unread > 9 ? "9+" : unread}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {token ? (
              <>
                <Link to="/profile" className="hidden sm:inline-flex" aria-label="My profile">
                  <Avatar src={user?.photo} name={user?.name} size={36} ring />
                </Link>
                <button onClick={() => setLogoutOpen(true)} className="icon-btn" aria-label="Log out" title="Log out">
                  <LogOut className="h-[18px] w-[18px]" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">Sign in</span>
                </Link>
                <Link to="/signup" className="btn-primary !px-4">
                  <UserPlus className="h-4 w-4" />
                  <span className="hidden sm:inline">Join</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      {token && (
        <nav
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-line bg-[var(--surface)] pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              aria-label={label}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium transition-colors ${
                  isActive ? "text-brand" : "text-muted active:text-ink"
                }`
              }
            >
              <span className="relative">
                <Icon className="h-[22px] w-[22px]" />
                {to === "/notifications" && unread > 0 && (
                  <span className="badge absolute -top-2 left-3">{unread > 9 ? "9+" : unread}</span>
                )}
              </span>
              {label}
            </NavLink>
          ))}
        </nav>
      )}
      {logoutOpen && (
        <Modal
          title="Log out?"
          description="You'll need to sign in again to see your feed, saved posts and alerts."
          onClose={() => setLogoutOpen(false)}
        >
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" className="btn-ghost" onClick={() => setLogoutOpen(false)}>
              Stay signed in
            </button>
            <button type="button" className="btn-danger" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
