import axios from "axios";

const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost/ReactProject/backend/";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Request interceptor: attach token only if it exists AND the endpoint is protected
api.interceptors.request.use(
  (config) => {
    // Skip attaching token for login/signup
    if (!config.url.includes("auth.php?action=login") && !config.url.includes("auth.php?action=signup")) {
      const token = localStorage.getItem("token");
      if (!token) throw new axios.Cancel("No token found, request blocked");
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) return Promise.reject({ message: error.message });
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
