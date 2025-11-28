import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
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
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;
          
        case 403:
          // Forbidden
          console.error('Access forbidden');
          break;
          
        case 404:
          // Not found
          console.error('Resource not found');
          break;
          
        case 500:
          // Server error
          console.error('Server error occurred');
          break;
          
        default:
          console.error(`Error ${status}:`, data.message || 'An error occurred');
      }
      
      return Promise.reject({
        status,
        message: data.message || 'An error occurred',
        errors: data.errors || []
      });
    } else if (error.request) {
      // Request made but no response received
      console.error('No response received:', error.request);
      return Promise.reject({
        status: 0,
        message: 'No response from server. Please check your connection.',
        errors: []
      });
    } else {
      // Something else happened
      console.error('Request setup error:', error.message);
      return Promise.reject({
        status: 0,
        message: error.message || 'Request failed',
        errors: []
      });
    }
  }
);

// Auth API calls
export const authAPI = {
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  getUserStats: () => api.get('/auth/stats'),
};

// Bill API calls
export const billAPI = {
  uploadBill: (billData) => api.post('/bills', billData),
  getBills: (params = {}) => api.get('/bills', { params }),
  getBillById: (id) => api.get(`/bills/${id}`),
  deleteBill: (id) => api.delete(`/bills/${id}`),
  getBillStats: () => api.get('/bills/stats'),
};

// Lifestyle API calls
export const lifestyleAPI = {
  getQuestions: () => api.get('/lifestyle/questions'),
  submitQuiz: (quizData) => api.post('/lifestyle', quizData),
  getLifestyleData: () => api.get('/lifestyle'),
  getLifestyleStats: () => api.get('/lifestyle/stats'),
  deleteLifestyleData: () => api.delete('/lifestyle'),
};

// Waste API calls
export const wasteAPI = {
  classifyWaste: (formData) => {
    return api.post('/waste/classify', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getWasteHistory: (params = {}) => api.get('/waste', { params }),
  getWasteStats: () => api.get('/waste/stats'),
  getWasteById: (id) => api.get(`/waste/${id}`),
  deleteWaste: (id) => api.delete(`/waste/${id}`),
};

// Carbon API calls
export const carbonAPI = {
  calculateFootprint: () => api.post('/carbon/calculate'),
  getFootprint: () => api.get('/carbon'),
  getHistory: (params = {}) => api.get('/carbon/history', { params }),
  getTips: () => api.get('/carbon/tips'),
  getComparison: () => api.get('/carbon/compare'),
};

// Health check
export const healthCheck = () => api.get('/health');

// Utility functions
export const apiUtils = {
  // Handle file upload
  createFormData: (file, additionalData = {}) => {
    const formData = new FormData();
    formData.append('image', file);
    
    Object.keys(additionalData).forEach(key => {
      formData.append(key, additionalData[key]);
    });
    
    return formData;
  },
  
  // Parse error messages
  parseError: (error) => {
    if (error.response) {
      return error.response.data.message || 'An error occurred';
    } else if (error.request) {
      return 'Network error. Please check your connection.';
    } else {
      return error.message || 'An unexpected error occurred';
    }
  },
  
  // Format API response
  formatResponse: (response) => {
    if (response.data && response.data.success) {
      return {
        success: true,
        data: response.data.data,
        message: response.data.message
      };
    } else {
      return {
        success: false,
        error: response.data.message || 'Request failed',
        data: null
      };
    }
  },
  
  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
  
  // Clear authentication
  clearAuth: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

export default api;