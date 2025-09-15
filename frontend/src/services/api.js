import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token to requests
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          // Only redirect if not already on login page
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
          break;
        case 403:
          // Forbidden - user doesn't have permission
          if (process.env.NODE_ENV === 'development') {
            console.error('Access denied:', data.message);
          }
          break;
        case 404:
          // Not found
          if (process.env.NODE_ENV === 'development') {
            console.error('Resource not found:', data.message);
          }
          break;
        case 422:
          // Validation error
          if (process.env.NODE_ENV === 'development') {
            console.error('Validation error:', data.errors);
          }
          break;
        case 429:
          // Too many requests
          if (process.env.NODE_ENV === 'development') {
            console.error('Rate limit exceeded:', data.message);
          }
          break;
        case 500:
          // Server error
          if (process.env.NODE_ENV === 'development') {
            console.error('Server error:', data.message);
          }
          break;
        default:
          if (process.env.NODE_ENV === 'development') {
            console.error('API error:', data.message);
          }
      }
    } else if (error.request) {
      // Network error
      if (process.env.NODE_ENV === 'development') {
        console.error('Network error:', error.message);
      }
    } else {
      // Other error
      if (process.env.NODE_ENV === 'development') {
        console.error('Error:', error.message);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api; 