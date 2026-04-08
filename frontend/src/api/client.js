import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export const adminClient = axios.create({
  baseURL: `${API_BASE_URL}/admin`,
});

adminClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("deepblood_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export { API_BASE_URL };
