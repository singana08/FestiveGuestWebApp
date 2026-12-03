import axios from 'axios';

// The live API, unless the build sets VITE_API_URL: the UAT build does, and so can .env.local for a local API
// (http://localhost:7219). The chat hub lives on the same host.
export const API_HOST = import.meta.env.VITE_API_URL || 'https://festive-guest-api.azurewebsites.net';

// Create axios instance with security defaults
const api = axios.create({
  baseURL: `${API_HOST}/api`,
  timeout: 60000 // 60 second timeout
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', {
      method: config.method?.toUpperCase(),
      url: config.baseURL + '/' + config.url,
      headers: { ...config.headers, Authorization: config.headers.Authorization ? '[HIDDEN]' : undefined }
    });
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    try {
      // Use localStorage consistently
      const userStr = localStorage.getItem('user');
      
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user && user.token) {
          config.headers.Authorization = `Bearer ${user.token}`;
        }
      }
    } catch {
      console.warn('Failed to read user from storage');
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiration and better error logging
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Enhanced error logging for debugging
    console.error('API Error Details:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      method: error.config?.method,
      baseURL: error.config?.baseURL,
      data: error.response?.data,
      message: error.message
    });

    // Only treat this as "your session expired" if the request actually sent
    // a token that got rejected. A 401 on a request that never had a token
    // (e.g. a logged-out visitor on a public page like /profile/:userName,
    // whose backend endpoints happen to require auth) isn't an expired
    // session — redirecting to /login there was breaking every public page
    // for anyone not already logged in. Let those calls fail and let the
    // calling component degrade gracefully instead.
    // Only 401 means the session is gone. A 403 is "signed in, but not allowed"
    // (e.g. messaging someone who blocked you) and must not log the user out.
    const hadToken = !!error.config?.headers?.Authorization;
    if (hadToken && error.response?.status === 401) {
      // Token expired or invalid - clear all auth data
      localStorage.removeItem('user');
      localStorage.removeItem('userId');

      // Dispatch storage event to notify other components
      window.dispatchEvent(new Event('storage'));

      // Redirect to login only if not already there
      if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;