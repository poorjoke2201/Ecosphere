// Standard emission factors (kg CO2 per unit)

const EMISSION_FACTORS = {
  // Energy: kg CO2 per kWh (varies by country, using India avg)
  electricity: 0.82,
  
  // Transport: kg CO2 per km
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
  
  // Diet: kg CO2 per year (average)
  diet: {
    vegan: 1500,
    vegetarian: 1700,
    pescatarian: 1900,
    meat_eater: 2500
  },
  
  // Waste: kg CO2 saved per kg waste
  waste: {
    recyclable: 0.5,  // CO2 saved by recycling
    compostable: 0.3, // CO2 saved by composting
    landfill: 0.8,    // CO2 emitted if sent to landfill
    hazardous: 1.2
  },
  
  // Shopping
  shopping: {
    rarely: 50,      // kg CO2 per year
    monthly: 200,
    weekly: 500,
    daily: 1000
  }
};

// Calculate electricity CO2 emissions
const calculateElectricityCO2 = (unitsKWh) => {
  return unitsKWh * EMISSION_FACTORS.electricity;
};

// Calculate transport CO2 emissions
const calculateTransportCO2 = (mode, kmPerDay, fuelType = 'petrol') => {
  let key = mode;
  if (mode === 'car' || mode === 'bike') {
    key = `${mode}_${fuelType}`;
  }
  
  const dailyCO2 = (EMISSION_FACTORS.transport[key] || 0) * kmPerDay;
  return dailyCO2 * 365; // Annual CO2 in kg
};

// Calculate lifestyle CO2 emissions
const calculateLifestyleCO2 = (lifestyleData) => {
  let total = 0;
  const breakdown = {
    transport: 0,
    diet: 0,
    shopping: 0,
    water: 0
  };
  
  // Transport
  if (lifestyleData.transport) {
    breakdown.transport = calculateTransportCO2(
      lifestyleData.transport.primaryMode,
      lifestyleData.transport.kmPerDay,
      lifestyleData.transport.fuelType
    );
  }
  
  // Diet
  if (lifestyleData.diet) {
    breakdown.diet = EMISSION_FACTORS.diet[lifestyleData.diet.type] || 0;
  }
  
  // Shopping
  if (lifestyleData.shopping) {
    breakdown.shopping = EMISSION_FACTORS.shopping[lifestyleData.shopping.clothingFrequency] || 0;
    // Reduce by 20% if buys local
    if (lifestyleData.shopping.buyLocal) {
      breakdown.shopping *= 0.8;
    }
  }
  
  // Water (simplified: 0.5 kg CO2 per minute of hot shower per year)
  if (lifestyleData.waterUsage && lifestyleData.waterUsage.showerMinutes) {
    breakdown.water = lifestyleData.waterUsage.showerMinutes * 0.5 * 365;
    if (lifestyleData.waterUsage.usesRainwater) {
      breakdown.water *= 0.7; // 30% reduction
    }
  }
  
  total = breakdown.transport + breakdown.diet + breakdown.shopping + breakdown.water;
  
  return { total, breakdown };
};

// Calculate waste impact
const calculateWasteCO2 = (category, weightKg = 0.5) => {
  // Positive = saved, Negative = emitted
  if (category === 'recyclable' || category === 'compostable') {
    return weightKg * EMISSION_FACTORS.waste[category]; // Saved
  } else {
    return -1 * weightKg * EMISSION_FACTORS.waste[category]; // Emitted
  }
};

// Compare to average (India avg: 1900 kg CO2/year)
const compareToAverage = (totalCO2) => {
  const indiaAverage = 1900;
  const percentage = ((totalCO2 - indiaAverage) / indiaAverage) * 100;
  
  let category;
  if (percentage < -30) category = 'excellent';
  else if (percentage < 0) category = 'good';
  else if (percentage < 20) category = 'average';
  else if (percentage < 50) category = 'needs_improvement';
  else category = 'critical';
  
  return { percentage: Math.round(percentage), category };
};

// Generate recommendations based on breakdown
const generateRecommendations = (breakdown) => {
  const recommendations = [];
  
  if (breakdown.energy > 500) {
    recommendations.push({
      category: 'Energy',
      action: 'Switch to LED bulbs and unplug devices when not in use',
      potentialSavings: 100
    });
  }
  
  if (breakdown.transport > 1000) {
    recommendations.push({
      category: 'Transport',
      action: 'Try carpooling or public transport 2 days a week',
      potentialSavings: 200
    });
  }
  
  if (breakdown.lifestyle > 2000) {
    recommendations.push({
      category: 'Diet',
      action: 'Reduce meat consumption by 1 meal per week',
      potentialSavings: 150
    });
  }
  
  return recommendations;
};

module.exports = {
  EMISSION_FACTORS,
  calculateElectricityCO2,
  calculateTransportCO2,
  calculateLifestyleCO2,
  calculateWasteCO2,
  compareToAverage,
  generateRecommendations
};