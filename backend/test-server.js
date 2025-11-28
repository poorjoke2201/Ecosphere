const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Basic middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '🌍 Ecosphere API is running!',
    timestamp: new Date().toISOString()
  });
});

// Simple auth test route
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (email === 'demo@ecosphere.app' && password === 'demo123') {
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          _id: 'demo123',
          name: 'Demo User',
          email: 'demo@ecosphere.app',
          ecoPoints: 100
        },
        token: 'demo_jwt_token_12345'
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Test server running on port ${PORT}`);
});