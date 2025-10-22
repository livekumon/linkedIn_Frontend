import axios from 'axios';

// Get API URL from localStorage settings or environment variable
const getApiUrl = () => {
  // Determine default based on environment
  const isLocalhost = typeof window !== 'undefined' && 
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  
  const defaultMode = isLocalhost ? 'local' : 'production';
  const apiMode = localStorage.getItem('apiMode') || defaultMode;
  const customUrl = localStorage.getItem('customApiUrl');

  const API_URLS = {
    production: 'https://linkedinautopost-6ppow.ondigitalocean.app/api',
    local: 'http://localhost:3000/api',
    docker: 'http://localhost:5001/api',
    custom: customUrl || 'http://localhost:3000/api',
  };

  return API_URLS[apiMode] || process.env.REACT_APP_API_URL || API_URLS.production;
};

const API_URL = getApiUrl();

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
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

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', {
    ...data,
    tenantId: process.env.REACT_APP_TENANT_ID || 'default-tenant'
  }),
  login: (data) => api.post('/auth/login', {
    ...data,
    tenantId: process.env.REACT_APP_TENANT_ID || 'default-tenant'
  }),
  googleLogin: (idToken) => api.post('/auth/google-login', {
    idToken,
    tenantId: process.env.REACT_APP_TENANT_ID || 'default-tenant'
  }),
  getCurrentUser: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};

export default api;


