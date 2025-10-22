import axios from 'axios';

// Get API URL from localStorage settings or environment variable
const getApiUrl = () => {
  // Check for URL parameter override (highest priority)
  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    const forceMode = urlParams.get('api');
    if (forceMode && ['production', 'local', 'docker'].includes(forceMode)) {
      localStorage.setItem('apiMode', forceMode);
      console.log(`🔄 Forced API mode from URL parameter: ${forceMode}`);
    }
  }
  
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

  const selectedUrl = API_URLS[apiMode] || process.env.REACT_APP_API_URL || API_URLS.production;
  
  console.log('🔗 API Configuration:', {
    hostname: window.location.hostname,
    isLocalhost,
    defaultMode,
    selectedMode: apiMode,
    apiUrl: selectedUrl
  });
  
  return selectedUrl;
};

const api = axios.create({
  baseURL: getApiUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
});

// Update baseURL dynamically on each request
api.interceptors.request.use(
  (config) => {
    // Recalculate API URL on each request to pick up any changes
    const currentUrl = getApiUrl();
    config.baseURL = currentUrl;
    
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.method.toUpperCase()} ${response.config.url} - Status: ${response.status}`);
    return response;
  },
  (error) => {
    if (error.code === 'ERR_NETWORK') {
      console.error('❌ Network Error - Backend not reachable:', error.config?.baseURL);
      console.error('Check if backend is running on port 3000');
    } else if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    console.error('❌ API Error:', error.response?.data || error.message);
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


