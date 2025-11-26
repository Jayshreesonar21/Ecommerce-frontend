import axios from 'axios';
import { getToken, clearAuth } from '../utils/helpers';

const baseURL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({ baseURL, withCredentials: false });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  r => r,
  (err) => {
    if (err?.response?.status === 401) {
      clearAuth();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;
