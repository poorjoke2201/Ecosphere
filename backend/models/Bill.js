const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  billType: {
    type: String,
    enum: ['old', 'smart'],
    required: true
  },
  totalUnits: {
    type: Number,
    required: true,
    min: 0
  },
  billAmount: {
    type: Number,
    min: 0,
    default: 0
  },
  billingPeriod: {
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    }
  },
  // For old bills - manual appliance entry
  appliances: [{
    name: {
      type: String,
      required: true,
      enum: ['AC', 'Refrigerator', 'TV', 'Fan', 'Water Heater', 'Washing Machine', 'Microwave', 'Laptop', 'Desktop', 'Iron', 'Router', 'Lights']
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    avgHoursPerDay: {
      type: Number,
      required: true,
      min: 0,
      max: 24
    }
  }],
  // For smart bills - hourly data
  hourlyData: [{
    hour: {
      type: Number,
      min: 0,
      max: 23
    },
    consumption: {
      type: Number,
      min: 0
    }
  }],
  // Calculated breakdown
  applianceBreakdown: [{
    appliance: String,
    estimatedUnits: Number,
    percentage: Number,
    estimatedCO2: Number
  }],
  totalCO2Emission: {
    type: Number,
    default: 0
  },
  recommendations: [{
    appliance: String,
    tip: String,
    potentialSavings: Number
  }]
}, {
  timestamps: true
});

// Index for faster queries
billSchema.index({ user: 1, createdAt: -1 });

// Virtual for monthly average
billSchema.virtual('monthlyAverage').get(function() {
  const days = Math.ceil((this.billingPeriod.endDate - this.billingPeriod.startDate) / (1000 * 60 * 60 * 24));
  return days > 0 ? (this.totalUnits / days) * 30 : 0;
});

// Method to calculate CO2 emission
billSchema.methods.calculateCO2 = function() {
  // India emission factor: 0.82 kg CO2 per kWh
  this.totalCO2Emission = this.totalUnits * 0.82;
  return this.totalCO2Emission;
};

// Method to validate billing period
billSchema.pre('save', function(next) {
  if (this.billingPeriod.endDate <= this.billingPeriod.startDate) {
    return next(new Error('End date must be after start date'));
  }
  
  // Calculate CO2 if not already set
  if (this.totalCO2Emission === 0) {
    this.calculateCO2();
  }
  
  next();
});

const Bill = mongoose.model('Bill', billSchema);

module.exports = Bill