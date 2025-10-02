import { API_URL } from "@chat-widget/constants/end-points";
import axios from "axios";
import Cookies from "js-cookie";
const api = axios.create({
  withCredentials: true,
  baseURL: API_URL,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
    "x-client-id": "admin",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get("access_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers["x-client-id"] = "admin";
    return config;
  },
  (error) => {
    console.log("Request Error:", error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    console.log("API Error:", {
      method: error.config?.method?.toUpperCase(),
      url: error.config?.url,
      fullURL: `${error.config?.baseURL}${error.config?.url}`,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data,
    });
    return Promise.reject(error);
  }
);

export default api;
