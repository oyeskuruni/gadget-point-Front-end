
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

// Request Interceptor
api.interceptors.request.use((config) => {

    // Automatically add /api prefix
    if (
        config.url &&
        !/^https?:\/\//.test(config.url) &&
        !config.url.startsWith("/api/")
    ) {
        config.url = `/api${config.url}`;
    }

    // Attach JWT Token
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Response Interceptor
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const url = error.config?.url || "";

    // শুধু public authentication calls-এ automatic logout বন্ধ
    const isPublicAuthCall =
      url.includes("/api/auth/login") ||
      url.includes("/api/auth/register") ||
      url.includes("/api/auth/google");

    if (error.response?.status === 401 && !isPublicAuthCall) {
      localStorage.removeItem("token");
      window.dispatchEvent(new Event("auth:logout"));
    }

    return Promise.reject(error);
  }
);

export default api;
