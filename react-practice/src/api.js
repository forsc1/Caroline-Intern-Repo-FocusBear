import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",

  timeout: 5000,

  headers: {
    accept: "*/*",
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("demoAuthToken");

    config.headers["X-Request-ID"] = crypto.randomUUID();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

export default api;