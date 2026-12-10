import axios from "axios";

export const api = axios.create({
  baseURL: "https://route-posts.routemisr.com",
});

// Attach the token to every request (no more repeating the header everywhere)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// An expired or rejected token used to leave the app on a broken signed-in
// shell full of 401s. Clear it and send the person back to the login screen.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url: string = error?.config?.url ?? "";
    const isAuthCall = url.includes("/users/signin") || url.includes("/users/signup");

    if (status === 401 && !isAuthCall && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      const loginPath = `${import.meta.env.BASE_URL.replace(/\/+$/, "")}/login`;
      if (!window.location.pathname.endsWith("/login")) {
        window.location.assign(loginPath);
      }
    }
    return Promise.reject(error);
  },
);

export function getErrorMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message || fallback;
  }
  return error instanceof Error ? error.message : fallback;
}
