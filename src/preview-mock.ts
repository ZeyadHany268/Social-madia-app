/* eslint-disable @typescript-eslint/no-explicit-any */
// Mock backend for the preview build: the real app, real components, fixture
// data. Nothing here ships in the app bundle.
import type { AxiosAdapter, AxiosRequestConfig, AxiosResponse } from "axios";
import {
  bookmarks,
  comments,
  feed,
  notifications,
  profileData,
  suggestions,
  unreadCount,
} from "./preview-fixtures";

const ok = (config: AxiosRequestConfig, data: any): Promise<AxiosResponse> =>
  Promise.resolve({ data, status: 200, statusText: "OK", headers: {}, config } as AxiosResponse);

export const mockAdapter: AxiosAdapter = (config) => {
  const url = config.url ?? "";
  const method = (config.method ?? "get").toLowerCase();
  const posts = (feed.data as any).posts;

  if (url.startsWith("/users/signin") || url.startsWith("/users/signup"))
    return ok(config, { success: true, message: "Welcome back", data: { token: "preview-token" } });
  if (url.startsWith("/users/profile-data")) return ok(config, profileData);
  if (url.startsWith("/users/suggestions")) return ok(config, suggestions);
  if (url.startsWith("/users/bookmarks")) return ok(config, bookmarks);
  if (url.startsWith("/notifications/unread-count")) return ok(config, unreadCount);
  if (url.startsWith("/notifications")) return ok(config, notifications);
  if (/^\/posts\/[^/]+\/comments/.test(url)) return ok(config, comments);
  if (/^\/posts\/[^/]+\/likes/.test(url)) return ok(config, { data: { likes: [] } });
  if (/^\/posts\/[^/]+$/.test(url) && method === "get") {
    const post = posts.find((p: any) => url.includes(p._id)) ?? posts[0];
    return ok(config, { success: true, message: "ok", data: { post, comments: (comments.data as any).comments } });
  }
  if (url.startsWith("/posts")) {
    if (method === "get") return ok(config, feed);
    return ok(config, { success: true, message: "ok", data: {} });
  }
  return ok(config, { success: true, message: "ok", data: {} });
};
