import { Link } from "react-router-dom";
import { Bookmark, Bell } from "lucide-react";
import { useUser } from "../Context/UserContext";
import Avatar from "./Avatar";

export default function MiniProfileCard() {
  const { user } = useUser();

  return (
    <div className="surface card overflow-hidden">
      <div className="bg-brand-gradient relative h-16 overflow-hidden">
        {user?.cover && (
          <img src={user.cover} alt="" width={400} height={128} className="h-full w-full object-cover" />
        )}
      </div>
      <div className="px-4 pb-4">
        <Link to="/profile" className="relative z-[1] -mt-7 block w-fit" aria-label="Open my profile">
          <Avatar src={user?.photo} name={user?.name} size={56} ring />
        </Link>

        {user ? (
          <>
            <Link
              to="/profile"
              className="mt-3 block truncate font-display text-base text-ink underline-offset-2 hover:underline"
            >
              {user.name}
            </Link>
            <p className="truncate text-sm text-muted">@{user.username}</p>

            {/* Two blocks side by side: the numbers sit above their labels, so a
                long count can never push the second stat out of the card. */}
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 border-t border-line pt-3">
              <div className="min-w-0">
                <dd className="text-sm font-semibold tabular-nums text-ink">{user.followersCount}</dd>
                <dt className="truncate text-xs text-muted">Followers</dt>
              </div>
              <div className="min-w-0">
                <dd className="text-sm font-semibold tabular-nums text-ink">{user.followingCount}</dd>
                <dt className="truncate text-xs text-muted">Following</dt>
              </div>
            </dl>
          </>
        ) : (
          <div className="mt-3 space-y-2">
            <div className="skeleton h-5 w-32 rounded-full" />
            <div className="skeleton h-4 w-24 rounded-full" />
          </div>
        )}

        <nav className="mt-3 space-y-0.5 border-t border-line pt-2 text-sm" aria-label="Shortcuts">
          <Link
            to="/bookmarks"
            className="flex items-center gap-3 rounded-lg px-2 py-2 text-muted transition-colors hover:bg-soft hover:text-ink"
          >
            <Bookmark className="h-4 w-4" /> Saved posts
          </Link>
          <Link
            to="/notifications"
            className="flex items-center gap-3 rounded-lg px-2 py-2 text-muted transition-colors hover:bg-soft hover:text-ink"
          >
            <Bell className="h-4 w-4" /> Notifications
          </Link>
        </nav>
      </div>
    </div>
  );
}
