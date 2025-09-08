import axios from "axios";
import Cookies from "js-cookie";
const api = axios.create({
  withCredentials: true,
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api` || "http://localhost:5000",
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
    "x-client-id": "app",
  },
});

api.interceptors.request.use(
  (config) => {
    // console.log("🚀 API Request:", {
    //   method: config.method?.toUpperCase(),
    //   url: config.url,
    //   fullURL: `${config.baseURL}${config.url}`,
    //   data: config.data,
    // });

    const token = Cookies.get("access_token");
    const clientId = localStorage.getItem("clientId");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (clientId) {
      config.headers["x-client-id"] = clientId;
    }
    return config;
  },
  (error) => {
    console.log("Request Error:", error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    // console.log("API Response:", {
    //   method: response.config.method?.toUpperCase(),
    //   url: response.config.url,
    //   status: response.status,
    //   data: response.data,
    // });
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
