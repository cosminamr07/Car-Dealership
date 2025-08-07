import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080",
 // withCredentials: true,
});

axiosInstance.interceptors.request.use((config) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const token = userInfo?.token;

  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }

  return config;
});

export default axiosInstance;
