const mongoose = require('mongoose');

const wasteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  classification: {
    category: {
      type: String,
      enum: ['recyclable', 'compostable', 'landfill', 'hazardous'],
      required: true
    },
    confidence: {
      type: Number,
      required: true,
      min: 0,
      max: 1
    },
    specificType: {
      type: String,
      required: true
    }
  },
  estimatedWeight: {
    type: Number,
    default: 0.5,
    min: 0
  },
  co2Impact: {
    type: Number,
    required: true
  },
  disposalTip: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

// Index for faster queries
wasteSchema.index({ user: 1, createdAt: -1 });
wasteSchema.index({ 'classification.category': 1 });

// Method to calculate CO2 impact based on category
wasteSchema.methods.calculateCO2Impact = function() {
  const impactFactors = {
    recyclable: 0.5,    // kg CO2 saved per kg
    compostable: 0.3,   // kg CO2 saved per kg
    landfill: -0.8,     // kg CO2 emitted per kg
    hazardous: -1.2     // kg CO2 emitted per kg
  };

  this.co2Impact = this.estimatedWeight * impactFactors[this.classification.category];
  return this.co2Impact;
};

// Method to get disposal tip based on category
wasteSchema.methods.getDisposalTip = function() {
  const tips = {
    recyclable: "Great! Place this in your blue recycling bin. Make sure it's clean and dry.",
    compostable: "Perfect for composting! Add it to your compost bin or garden.",
    landfill: "This should go in the general waste bin. Consider reducing such items in the future.",
    hazardous: "⚠️ Requires special disposal. Contact your local waste management facility."
  };

  return tips[this.classification.category];
};

// Pre-save hook to calculate CO2 impact and disposal tip
wasteSchema.pre('save', function(next) {
  if (this.isNew || this.isModified('classification')) {
    this.calculateCO2Impact();
    this.disposalTip = this.getDisposalTip();
  }
  next();
});

// Virtual for positive impact (saved CO2)
wasteSchema.virtual('co2Saved').get(function() {
  return this.co2Impact > 0 ? this.co2Impact : 0;
});

// Virtual for negative impact (emitted CO2)
wasteSchema.virtual('co2Emitted').get(function() {
  return this.co2Impact < 0 ? Math.abs(this.co2Impact) : 0;
});

const Waste = mongoose.model('Waste', wasteSchema);

module.exports = Waste;