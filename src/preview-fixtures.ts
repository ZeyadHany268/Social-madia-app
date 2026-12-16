// Fixture data for the preview build. The preview runs the real app against a
// mock adapter so the screens can be recorded without a live account.

const avatar = (n: number) => `https://i.pravatar.cc/160?img=${n}`;
const photo = (seed: string) => `https://picsum.photos/seed/${seed}/900/620`;

export const me = {
  _id: "u-me",
  id: "u-me",
  name: "Zeyad Hany",
  username: "zeyadhany",
  email: "zeyad@example.com",
  dateOfBirth: "2005-08-24",
  gender: "male" as const,
  photo: avatar(12),
  cover: photo("cover-connect"),
  bookmarks: [],
  followers: ["u-1", "u-2", "u-3", "u-4"],
  following: ["u-1", "u-2"],
  createdAt: "2026-02-11T10:00:00.000Z",
  followersCount: 428,
  followingCount: 186,
  bookmarksCount: 12,
};

const person = (id: string, name: string, username: string, img: number) => ({
  _id: id,
  id,
  name,
  username,
  photo: avatar(img),
});

const posts = [
  {
    _id: "p-1",
    id: "p-1",
    body: "Shipped the new motion pass tonight. Everything on this screen moves now, nothing snaps.",
    image: photo("motion"),
    privacy: "public",
    user: person("u-1", "Nour Adel", "nouradel", 5),
    sharedPost: null,
    likes: ["u-2", "u-3"],
    createdAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    commentsCount: 6,
    topComment: null,
    sharesCount: 2,
    likesCount: 128,
    isShare: false,
    bookmarked: false,
  },
  {
    _id: "p-2",
    id: "p-2",
    body: "Cairo at 6pm, shot on the way home.",
    image: photo("cairo"),
    privacy: "public",
    user: person("u-2", "Mariam Hassan", "mariamh", 45),
    sharedPost: null,
    likes: [],
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    commentsCount: 12,
    topComment: null,
    sharesCount: 5,
    likesCount: 342,
    isShare: false,
    bookmarked: true,
  },
  {
    _id: "p-3",
    id: "p-3",
    body: "Reading week is over, the feed is back. Three things I learned building this app: ship smaller, watch the frame time, and never trust a gradient you have not seen on a phone.",
    image: null,
    privacy: "public",
    user: person("u-3", "Omar Tarek", "omart", 33),
    sharedPost: null,
    likes: ["u-1"],
    createdAt: new Date(Date.now() - 9 * 60 * 60 * 1000).toISOString(),
    commentsCount: 4,
    topComment: null,
    sharesCount: 1,
    likesCount: 76,
    isShare: false,
    bookmarked: false,
  },
  {
    _id: "p-4",
    id: "p-4",
    body: "Glass, light and a bit of noise. Still the best combination.",
    image: photo("glass"),
    privacy: "public",
    user: person("u-4", "Salma Youssef", "salmay", 20),
    sharedPost: null,
    likes: ["u-1", "u-2", "u-3"],
    createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
    commentsCount: 2,
    topComment: null,
    sharesCount: 0,
    likesCount: 91,
    isShare: false,
    bookmarked: false,
  },
];

export const feed = { success: true, message: "ok", data: { posts } };

export const suggestions = {
  success: true,
  message: "ok",
  data: {
    users: [
      person("u-5", "Hana Farid", "hanaf", 47),
      person("u-6", "Youssef Ali", "youssefa", 15),
      person("u-7", "Dina Samir", "dinas", 26),
    ],
  },
};

export const comments = {
  success: true,
  message: "ok",
  data: {
    comments: [
      {
        _id: "c-1",
        content: "The strand on the typing shot is the best part.",
        commentCreator: person("u-2", "Mariam Hassan", "mariamh", 45),
        post: "p-1",
        createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        likes: ["u-1"],
      },
    ],
  },
};

export const notifications = {
  success: true,
  message: "ok",
  data: {
    notifications: [
      {
        _id: "n-1",
        type: "like",
        recipient: "u-me",
        actor: person("u-1", "Nour Adel", "nouradel", 5),
        post: { _id: "p-1", body: "Shipped the new motion pass tonight." },
        read: false,
        createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
      },
      {
        _id: "n-2",
        type: "follow",
        recipient: "u-me",
        actor: person("u-4", "Salma Youssef", "salmay", 20),
        read: false,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
};

export const unreadCount = { success: true, message: "ok", data: { count: 2 } };

export const profileData = { success: true, message: "ok", data: { user: me } };

export const bookmarks = { success: true, message: "ok", data: { posts: [posts[1]] } };
