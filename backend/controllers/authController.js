const User = require('../models/User');
const { generateToken } = require('../middleware/auth');
const { validationResult } = require('express-validator');
const { asyncHandler } = require('../middleware/error');

// @desc    Register new user
// @route   POST /api/auth/signup
// @access  Public
const signup = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { name, email, password } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'User already exists with this email'
    });
  }

  // Create user
  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password
  });

  // Generate token
  const token = generateToken(user._id);

  // Get user profile (without password)
  const userProfile = user.getProfile();

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: userProfile,
      token
    }
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { email, password } = req.body;

  // Find user and include password for comparison
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  // Check password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  // Generate token
  const token = generateToken(user._id);

  // Get user profile (without password)
  const userProfile = user.getProfile();

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      user: userProfile,
      token
    }
  });
});

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.status(200).json({
    success: true,
    data: {
      user: user.getProfile()
    }
  });
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const { name, avatar } = req.body;
  
  // Find user
  const user = await User.findById(req.user._id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Update fields
  if (name) user.name = name.trim();
  if (avatar !== undefined) user.avatar = avatar;

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      user: user.getProfile()
    }
  });
});

// @desc    Get user statistics
// @route   GET /api/auth/stats
// @access  Private
const getUserStats = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Get additional stats from other models
  const Bill = require('../models/Bill');
  const Lifestyle = require('../models/Lifestyle');
  const Waste = require('../models/Waste');
  const CarbonFootprint = require('../models/CarbonFootprint');

  const [
    billCount,
    hasLifestyle,
    wasteCount,
    carbonFootprint
  ] = await Promise.all([
    Bill.countDocuments({ user: req.user._id }),
    Lifestyle.exists({ user: req.user._id }),
    Waste.countDocuments({ user: req.user._id }),
    CarbonFootprint.findOne({ user: req.user._id }).sort({ createdAt: -1 })
  ]);

  const stats = {
    ecoPoints: user.ecoPoints,
    badges: user.badges.length,
    totalCO2Saved: user.totalCO2Saved,
    billCount,
    hasLifestyleData: !!hasLifestyle,
    wasteCount,
    currentCarbonFootprint: carbonFootprint?.totalCO2 || 0,
    rank: calculateRank(user.ecoPoints)
  };

  res.status(200).json({
    success: true,
    data: stats
  });
});

// Helper function to calculate user rank
const calculateRank = (ecoPoints) => {
  if (ecoPoints >= 500) return 'Planet Protector';
  if (ecoPoints >= 250) return 'Eco Warrior';
  if (ecoPoints >= 100) return 'Recycling Champion';
  if (ecoPoints >= 50) return 'Green Beginner';
  return 'Eco Starter';
};

module.exports = {
  signup,
  login,
  getMe,
  updateProfile,
  getUserStats
};