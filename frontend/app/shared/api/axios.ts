import axios from 'axios';

// Create a configured axios instance
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor to add JWT token
api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interceptor for generic error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Return standard error message
    const message = error.response?.data?.message || error.message || 'Lỗi hệ thống hoặc không kết nối được server';
    return Promise.reject(new Error(message));
  }
);
