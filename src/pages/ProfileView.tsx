import { useState } from "react";
import { CalendarDays, FileText, Mail, Cake, VenusAndMars, Pencil } from "lucide-react";
import Avatar from "../Conpunant/Avatar";
import FollowButton from "../Conpunant/FollowButton";
import PostCard from "../Conpunant/PostCard";
import EmptyPosts from "../Conpunant/EmptyPosts";
import ErrorState from "../Conpunant/ErrorState";
import LoadingPosts from "../Conpunant/LoadingPosts";
import EditProfileModal from "../Conpunant/EditProfileModal";
import { getErrorMessage } from "../api/client";
import type { PostData } from "../Types/Post.type";
import type { UserProfile } from "../Types/userProfile.type";

function formatDate(date?: string) {
  if (!date) return "Not provided";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "Not provided";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

type Props = {
  user: UserProfile;
  isMe: boolean;
  posts: PostData[];
  postsLoading: boolean;
  postsError: boolean;
  postsErrorObj?: unknown;
  refetchPosts: () => void;
};

export default function ProfileView({ user, isMe, posts, postsLoading, postsError, postsErrorObj, refetchPosts }: Props) {
  const [editOpen, setEditOpen] = useState(false);

  const followers = user.followersCount ?? user.followers?.length ?? 0;
  const following = user.followingCount ?? user.following?.length ?? 0;
  const bookmarks = user.bookmarksCount ?? user.bookmarks?.length ?? 0;

  return (
    <div className="mx-auto w-full max-w-[912px] px-4 py-6">
      {/* Header */}
      <section className="surface card overflow-hidden">
        <div className="bg-brand-gradient relative h-32 overflow-hidden sm:h-40">
          {user.cover ? (
            <img src={user.cover} alt="" width={1200} height={320} className="h-full w-full object-cover" />
          ) : (
            <>
              <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border-[28px] border-white/10" />
              <div className="absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            </>
          )}
        </div>

        <div className="px-5 pb-5 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex min-w-0 items-end gap-4">
              <div className="-mt-10 shrink-0 sm:-mt-12">
                <Avatar src={user.photo} name={user.name} size={88} ring />
              </div>
              <div className="min-w-0 pb-1">
                <h1 className="truncate font-display text-xl text-ink sm:text-2xl">{user.name}</h1>
                <p className="truncate text-sm text-muted">@{user.username}</p>
              </div>
            </div>

            <div className="pb-1">
              {isMe ? (
                <button type="button" onClick={() => setEditOpen(true)} className="btn-ghost w-full sm:w-auto">
                  <Pencil size={16} /> Edit profile
                </button>
              ) : (
                <FollowButton userId={user._id} />
              )}
            </div>
          </div>

          <dl className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6 border-t border-line pt-4">
            <Stat label="Posts" value={posts.length} />
            <Stat label="Followers" value={followers} />
            <Stat label="Following" value={following} />
            {isMe ? (
              <Stat label="Saved" value={bookmarks} />
            ) : (
              <Stat label="Joined" value={formatDate(user.createdAt)} />
            )}
          </dl>
        </div>
      </section>

      <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-[260px_minmax(0,600px)]">
        {/* Details */}
        <aside className="surface card overflow-hidden">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-base text-ink">About</h2>
          </div>
          <div className="divide-y divide-[var(--line)] px-4">
            {isMe && <Detail icon={<Mail size={16} />} label="Email" value={user.email} />}
            <Detail icon={<Cake size={16} />} label="Birthday" value={formatDate(user.dateOfBirth)} />
            <Detail
              icon={<VenusAndMars size={16} />}
              label="Gender"
              value={user.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : "Not provided"}
            />
            <Detail icon={<CalendarDays size={16} />} label="Joined" value={formatDate(user.createdAt)} />
          </div>
        </aside>

        {/* Posts */}
        <section className="min-w-0 space-y-4">
          <h2 className="font-display text-lg text-ink">{isMe ? "My posts" : `Posts by ${user.name.split(" ")[0]}`}</h2>

          {postsLoading && <LoadingPosts count={2} />}
          {postsError && <ErrorState title="Couldn't load posts" message={getErrorMessage(postsErrorObj)} onRetry={refetchPosts} />}
          {!postsLoading && !postsError && posts.length === 0 && (
            <EmptyPosts
              icon={<FileText className="h-6 w-6" />}
              title="No posts yet"
              text={isMe ? "Posts you share will appear here." : `${user.name.split(" ")[0]} hasn't posted anything yet.`}
            />
          )}
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </section>
      </div>

      {editOpen && <EditProfileModal onClose={() => setEditOpen(false)} />}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-sm font-semibold text-ink">{value}</dd>
    </div>
  );
}

function Detail({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-start gap-3 py-3">
      <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-soft text-muted">{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted">{label}</p>
        <p className="mt-0.5 break-words text-sm font-medium text-ink">{value || "Not provided"}</p>
      </div>
    </div>
  );
}
