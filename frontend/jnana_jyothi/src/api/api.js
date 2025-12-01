import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token refresh on 401 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      const refreshToken = localStorage.getItem("refresh_token");
      if (refreshToken) {
        try {
          const response = await axios.post(`${API_BASE}/auth/token/refresh/`, {
            refresh: refreshToken,
          });
          const { access } = response.data;
          localStorage.setItem("access_token", access);
          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        } catch (refreshError) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          window.location.href = "/login";
          return Promise.reject(refreshError);
        }
      }
    }
    
    return Promise.reject(error);
  }
);

export const fetchCourses = () => api.get("/courses/");
export const fetchCourse = (slug) => api.get(`/courses/${slug}/`);
export const fetchTestimonials = () => api.get("/testimonials/");
export const postEnrollment = (payload) => api.post("/enroll/", payload);
export const postContactMessage = (payload) => api.post("/contact/", payload);

// Authentication endpoints
export const postLogin = (payload) => api.post("/auth/login/", payload);
export const postRegister = (payload) => api.post("/auth/register/", payload);
export const postGoogleAuth = (payload) => api.post("/auth/google/", payload);
export const getUser = () => api.get("/auth/user/");
export const postLogout = (payload) => api.post("/auth/logout/", payload);

export default api;
