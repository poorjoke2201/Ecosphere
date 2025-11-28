// Utility helper functions

// Format date to readable string
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Format number with commas
const formatNumber = (number) => {
  return new Intl.NumberFormat('en-US').format(number);
};

// Format CO2 emissions
const formatCO2 = (kg) => {
  if (kg >= 1000) {
    return `${(kg / 1000).toFixed(1)} tonnes`;
  }
  return `${Math.round(kg)} kg`;
};

// Calculate time ago
const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  
  return Math.floor(seconds) + " seconds ago";
};

// Generate random eco tip
const generateEcoTip = () => {
  const tips = [
    "Turn off lights when leaving a room to save energy.",
    "Use reusable bags instead of plastic ones.",
    "Take shorter showers to conserve water.",
    "Unplug devices when not in use to reduce phantom power.",
    "Choose public transport or carpool when possible.",
    "Buy local produce to reduce transportation emissions.",
    "Recycle paper, plastic, glass, and metal properly.",
    "Use a programmable thermostat to optimize heating/cooling.",
    "Plant trees or support reforestation efforts.",
    "Choose energy-efficient appliances with good ratings.",
    "Compost organic waste to reduce landfill emissions.",
    "Use LED bulbs instead of incandescent ones.",
    "Air-dry clothes instead of using a dryer when possible.",
    "Reduce meat consumption - try meatless Mondays.",
    "Fix leaks promptly to save water."
  ];
  
  return tips[Math.floor(Math.random() * tips.length)];
};

// Validate email format
const validateEmail = (email) => {
  const emailRegex = /^\S+@\S+\.\S+$/;
  return emailRegex.test(email);
};

// Validate password strength
const validatePassword = (password) => {
  const minLength = password.length >= 6;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  
  return {
    isValid: minLength && hasUpperCase && hasLowerCase && hasNumber,
    errors: [
      !minLength && 'Password must be at least 6 characters long',
      !hasUpperCase && 'Password must contain at least one uppercase letter',
      !hasLowerCase && 'Password must contain at least one lowercase letter',
      !hasNumber && 'Password must contain at least one number'
    ].filter(Boolean)
  };
};

// Sanitize user input
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/<script[^>]*>.*?<\/script>/gi, '') // Remove script tags
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&lt;script&gt;.*?&lt;\/script&gt;/gi, ''); // Remove encoded script tags
};

// Generate unique ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Calculate percentage change
const calculatePercentageChange = (oldValue, newValue) => {
  if (oldValue === 0) return newValue > 0 ? 100 : 0;
  return Math.round(((newValue - oldValue) / oldValue) * 100);
};

// Format file size
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Check if file is an image
const isImageFile = (filename) => {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
  const ext = filename.toLowerCase().substring(filename.lastIndexOf('.'));
  return imageExtensions.includes(ext);
};

// Generate random color (for charts/avatars)
const generateRandomColor = () => {
  const colors = [
    '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6',
    '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'
  ];
  
  return colors[Math.floor(Math.random() * colors.length)];
};

// Debounce function
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Deep clone object
const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

// Check if object is empty
const isEmptyObject = (obj) => {
  return Object.keys(obj).length === 0;
};

// Get initials from name
const getInitials = (name) => {
  if (!name) return '?';
  
  const parts = name.split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

module.exports = {
  formatDate,
  formatNumber,
  formatCO2,
  timeAgo,
  generateEcoTip,
  validateEmail,
  validatePassword,
  sanitizeInput,
  generateId,
  calculatePercentageChange,
  formatFileSize,
  isImageFile,
  generateRandomColor,
  debounce,
  deepClone,
  isEmptyObject,
  getInitials
};