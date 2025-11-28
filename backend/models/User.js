const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false // Don't include password in queries by default
  },
  ecoPoints: {
    type: Number,
    default: 0,
    min: 0
  },
  badges: [{
    name: {
      type: String,
      enum: ['Green Beginner', 'Recycling Champion', 'Eco Warrior', 'Planet Protector']
    },
    icon: String,
    earnedAt: {
      type: Date,
      default: Date.now
    }
  }],
  totalCO2Saved: {
    type: Number,
    default: 0,
    min: 0
  },
  avatar: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Index for faster queries
userSchema.index({ email: 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Add eco points
userSchema.methods.addEcoPoints = function(points) {
  this.ecoPoints += points;
  this.checkBadges();
  return this.save();
};

// Check and award badges
userSchema.methods.checkBadges = function() {
  const badges = [
    { name: 'Green Beginner', icon: '🌱', threshold: 50 },
    { name: 'Recycling Champion', icon: '♻️', threshold: 100 },
    { name: 'Eco Warrior', icon: '🌟', threshold: 250 },
    { name: 'Planet Protector', icon: '🏆', threshold: 500 }
  ];

  badges.forEach(badge => {
    if (this.ecoPoints >= badge.threshold && 
        !this.badges.some(b => b.name === badge.name)) {
      this.badges.push({
        name: badge.name,
        icon: badge.icon
      });
    }
  });
};

// Add CO2 saved
userSchema.methods.addCO2Saved = function(amount) {
  this.totalCO2Saved += amount;
  return this.save();
};

// Get user profile (without password)
userSchema.methods.getProfile = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

const User = mongoose.model('User', userSchema);

module.exports = User;