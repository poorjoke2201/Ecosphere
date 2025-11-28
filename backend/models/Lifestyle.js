const mongoose = require('mongoose');

const lifestyleSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Transport Section
  transport: {
    primaryMode: {
      type: String,
      enum: ['car', 'bike', 'public_transport', 'walk', 'cycle'],
      required: true
    },
    kmPerDay: {
      type: Number,
      required: true,
      min: 0
    },
    fuelType: {
      type: String,
      enum: ['petrol', 'diesel', 'electric', 'cng', 'none'],
      default: 'none'
    }
  },
  // Diet Section
  diet: {
    type: {
      type: String,
      enum: ['vegan', 'vegetarian', 'pescatarian', 'meat_eater'],
      required: true
    }
  },
  // Shopping Section
  shopping: {
    clothingFrequency: {
      type: String,
      enum: ['rarely', 'monthly', 'weekly', 'daily'],
      required: true
    },
    buyLocal: {
      type: Boolean,
      default: false
    }
  },
  // Waste Habits Section
  wasteHabits: {
    recyclesRegularly: {
      type: Boolean,
      default: false
    },
    compostsWaste: {
      type: Boolean,
      default: false
    },
    usesReusables: {
      type: Boolean,
      default: false
    }
  },
  // Water Usage Section
  waterUsage: {
    showerMinutes: {
      type: Number,
      required: true,
      min: 0,
      max: 120
    },
    usesRainwater: {
      type: Boolean,
      default: false
    }
  },
  // Calculated Data
  totalCO2Emission: {
    type: Number,
    default: 0
  },
  breakdown: {
    transport: { type: Number, default: 0 },
    diet: { type: Number, default: 0 },
    shopping: { type: Number, default: 0 },
    water: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Index for faster queries
lifestyleSchema.index({ user: 1 });
lifestyleSchema.index({ createdAt: -1 });

// Method to calculate CO2 emissions
lifestyleSchema.methods.calculateCO2 = function() {
  const emissionFactors = {
    transport: {
      car_petrol: 0.192,
      car_diesel: 0.171,
      car_electric: 0.053,
      car_cng: 0.156,
      bike_petrol: 0.084,
      public_transport: 0.089,
      walk: 0,
      cycle: 0
    },
    diet: {
      vegan: 1500,
      vegetarian: 1700,
      pescatarian: 1900,
      meat_eater: 2500
    },
    shopping: {
      rarely: 50,
      monthly: 200,
      weekly: 500,
      daily: 1000
    }
  };

  // Transport calculation (annual)
  const transportKey = this.transport.primaryMode === 'car' || this.transport.primaryMode === 'bike' 
    ? `${this.transport.primaryMode}_${this.transport.fuelType}` 
    : this.transport.primaryMode;
  
  const transportDaily = emissionFactors.transport[transportKey] * this.transport.kmPerDay;
  this.breakdown.transport = transportDaily * 365;

  // Diet calculation (annual)
  this.breakdown.diet = emissionFactors.diet[this.diet.type];

  // Shopping calculation (annual)
  this.breakdown.shopping = emissionFactors.shopping[this.shopping.clothingFrequency];
  if (this.shopping.buyLocal) {
    this.breakdown.shopping *= 0.8; // 20% reduction for local buying
  }

  // Water calculation (annual)
  this.breakdown.water = this.waterUsage.showerMinutes * 0.5 * 365;
  if (this.waterUsage.usesRainwater) {
    this.breakdown.water *= 0.7; // 30% reduction for rainwater usage
  }

  // Total calculation
  this.totalCO2Emission = this.breakdown.transport + 
                          this.breakdown.diet + 
                          this.breakdown.shopping + 
                          this.breakdown.water;

  return this.totalCO2Emission;
};

// Pre-save hook to calculate CO2
lifestyleSchema.pre('save', function(next) {
  if (this.isNew || this.isModified('transport') || this.isModified('diet') || 
      this.isModified('shopping') || this.isModified('waterUsage')) {
    this.calculateCO2();
  }
  next();
});

const Lifestyle = mongoose.model('Lifestyle', lifestyleSchema);

module.exports = Lifestyle;