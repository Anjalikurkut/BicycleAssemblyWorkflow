import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "https://localhost:44320/api";

const axiosClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 10000,
});

// Add auth token to all requests
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Token found, adding to request:", token.substring(0, 20) + "...");
    } else {
      console.warn("No token found in localStorage!");
    }
    console.log("API Request:", config.method.toUpperCase(), config.url, {
      hasAuth: !!token,
      authHeader: config.headers.Authorization ? "Set" : "Missing"
    });
    return config;
  },
  (error) => {
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

// Handle response errors
axiosClient.interceptors.response.use(
  (response) => {
    console.log("API Response:", response.status, response.config.url);
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized - redirecting to login");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    
    console.error("Response Error:", {
      status: error.response?.status,
      message: error.message,
      url: error.config?.url,
      data: error.response?.data,
      fullResponse: error.response
    });
    
    return Promise.reject(error);
  }
);

export default axiosClient;
