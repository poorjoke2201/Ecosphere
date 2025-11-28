const mongoose = require('mongoose');

const carbonFootprintSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // References to source data
  bills: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bill'
  }],
  lifestyle: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lifestyle'
  },
  wasteEntries: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Waste'
  }],
  // Aggregated totals
  totalCO2: {
    type: Number,
    required: true
  },
  breakdown: {
    energy: { type: Number, default: 0 },
    transport: { type: Number, default: 0 },
    lifestyle: { type: Number, default: 0 },
    waste: { type: Number, default: 0 }
  },
  // Comparison data
  comparedToAverage: {
    percentage: Number,
    category: {
      type: String,
      enum: ['excellent', 'good', 'average', 'needs_improvement', 'critical']
    }
  },
  // Auto-generated recommendations
  recommendations: [{
    category: {
      type: String,
      enum: ['Energy', 'Transport', 'Diet', 'Shopping', 'Water', 'Waste']
    },
    action: {
      type: String,
      required: true
    },
    potentialSavings: {
      type: Number,
      required: true
    },
    priority: {
      type: String,
      enum: ['high', 'medium', 'low'],
      default: 'medium'
    }
  }],
  // Time period
  periodStart: {
    type: Date,
    required: true
  },
  periodEnd: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

// Index for faster queries
carbonFootprintSchema.index({ user: 1, createdAt: -1 });
carbonFootprintSchema.index({ periodStart: 1, periodEnd: 1 });

// Method to calculate comparison to average (India: 1900 kg/year)
carbonFootprintSchema.methods.calculateComparison = function() {
  const averageEmission = 1900; // kg CO2 per year (India average)
  const percentage = ((this.totalCO2 - averageEmission) / averageEmission) * 100;
  
  this.comparedToAverage = {
    percentage: Math.round(percentage * 100) / 100,
    category: this.getCategory(percentage)
  };
  
  return this.comparedToAverage;
};

// Helper method to get category based on percentage
carbonFootprintSchema.methods.getCategory = function(percentage) {
  if (percentage < -30) return 'excellent';
  if (percentage < 0) return 'good';
  if (percentage < 20) return 'average';
  if (percentage < 50) return 'needs_improvement';
  return 'critical';
};

// Method to generate recommendations
carbonFootprintSchema.methods.generateRecommendations = function() {
  const recommendations = [];
  
  // Energy recommendations
  if (this.breakdown.energy > 500) {
    recommendations.push({
      category: 'Energy',
      action: 'Switch to LED bulbs and unplug devices when not in use',
      potentialSavings: 100,
      priority: 'high'
    });
  }
  
  if (this.breakdown.energy > 800) {
    recommendations.push({
      category: 'Energy',
      action: 'Consider installing solar panels or energy-efficient appliances',
      potentialSavings: 200,
      priority: 'high'
    });
  }
  
  // Transport recommendations
  if (this.breakdown.transport > 1000) {
    recommendations.push({
      category: 'Transport',
      action: 'Try carpooling or public transport 2 days a week',
      potentialSavings: 200,
      priority: 'high'
    });
  }
  
  if (this.breakdown.transport > 2000) {
    recommendations.push({
      category: 'Transport',
      action: 'Consider switching to an electric vehicle or cycling for short trips',
      potentialSavings: 500,
      priority: 'high'
    });
  }
  
  // Diet recommendations
  if (this.breakdown.diet > 2000) {
    recommendations.push({
      category: 'Diet',
      action: 'Reduce meat consumption by 1 meal per week',
      potentialSavings: 150,
      priority: 'medium'
    });
  }
  
  // Shopping recommendations
  if (this.breakdown.shopping > 400) {
    recommendations.push({
      category: 'Shopping',
      action: 'Buy local products and reduce fast fashion purchases',
      potentialSavings: 100,
      priority: 'medium'
    });
  }
  
  // Water recommendations
  if (this.breakdown.water > 2000) {
    recommendations.push({
      category: 'Water',
      action: 'Install low-flow showerheads and fix any leaks',
      potentialSavings: 50,
      priority: 'low'
    });
  }
  
  // Waste recommendations (if negative impact)
  if (this.breakdown.waste < 0) {
    recommendations.push({
      category: 'Waste',
      action: 'Increase recycling and composting to reduce landfill waste',
      potentialSavings: 100,
      priority: 'medium'
    });
  }
  
  this.recommendations = recommendations;
  return recommendations;
};

// Pre-save hook to calculate comparison and generate recommendations
carbonFootprintSchema.pre('save', function(next) {
  if (this.isNew || this.isModified('totalCO2') || this.isModified('breakdown')) {
    this.calculateComparison();
    this.generateRecommendations();
  }
  next();
});

const CarbonFootprint = mongoose.model('CarbonFootprint', carbonFootprintSchema);

module.exports = CarbonFootprint;