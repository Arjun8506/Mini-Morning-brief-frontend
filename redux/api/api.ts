import axios from "axios";

export const AUTH_KEY = "morning-brief-auth";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api",
  withCredentials: true,
});

// Send the saved login token with every request.
api.interceptors.request.use((config) => {
  const saved = localStorage.getItem(AUTH_KEY);
  if (saved) config.headers.Authorization = `Bearer ${JSON.parse(saved).token}`;
  return config;
});

// Token expired or invalid: forget it and go back to the login page.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.startsWith("/auth");
    if (error.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem(AUTH_KEY);
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);
