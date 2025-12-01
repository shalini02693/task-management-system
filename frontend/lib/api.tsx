import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
  withCredentials: true,
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("accessToken");
  if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  async err => {
     if (err?.response?.status === 401) {
      try {
        const refreshRes = await axios.post("http://localhost:4000/api/auth/refresh", {
          refreshToken: localStorage.getItem("refreshToken"),
        });
        localStorage.setItem("accessToken", refreshRes.data.accessToken);
        if (err.config && err.config.headers) {
          err.config.headers.Authorization = `Bearer ${refreshRes.data.accessToken}`;
          return axios(err.config);
        }
      } catch {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      }
    }
    return Promise.reject(err);
  }
);

export default api;
