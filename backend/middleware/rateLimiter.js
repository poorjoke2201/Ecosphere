const rateLimit = require('express-rate-limit');

// Detect environment
const isDev = process.env.NODE_ENV !== 'production';

// General API rate limiter
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: isDev ? 1000 : 100, // more generous limit in development
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  // Skip rate limiting entirely in development to avoid local throttling
  skip: () => isDev,
});

// Strict rate limiter for authentication endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later.'
  },
  skipSuccessfulRequests: true, // Don't count successful requests
});

// Rate limiter for Gemini API calls (to manage costs)
const geminiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // limit each IP to 10 Gemini requests per minute
  message: {
    success: false,
    message: 'Too many AI requests, please try again later.'
  },
  keyGenerator: (req) => {
    // Use user ID if available, otherwise IP
    return req.user ? req.user._id.toString() : req.ip;
  }
});

// Rate limiter for file uploads
const uploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // limit each IP to 20 uploads per hour
  message: {
    success: false,
    message: 'Too many uploads, please try again later.'
  }
});

module.exports = {
  generalLimiter,
  authLimiter,
  geminiLimiter,
  uploadLimiter
};