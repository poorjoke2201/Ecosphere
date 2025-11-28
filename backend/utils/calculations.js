// Carbon footprint calculation utilities

// Emission factors (kg CO2 per unit)
const EMISSION_FACTORS = {
  // Electricity: kg CO2 per kWh (India average)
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
  
  // Diet: kg CO2 per year
  diet: {
    vegan: 1500,
    vegetarian: 1700,
    pescatarian: 1900,
    meat_eater: 2500
  },
  
  // Shopping: kg CO2 per year
  shopping: {
    rarely: 50,
    monthly: 200,
    weekly: 500,
    daily: 1000
  },
  
  // Waste: kg CO2 per kg (positive = saved, negative = emitted)
  waste: {
    recyclable: 0.5,    // Saved by recycling
    compostable: 0.3,   // Saved by composting
    landfill: -0.8,     // Emitted by landfill
    hazardous: -1.2     // Emitted by hazardous waste
  },
  
  // Water: kg CO2 per minute of shower per year
  water: 0.5
};

// Appliance database for energy breakdown
const APPLIANCE_DATABASE = {
  'AC': { watts: 1500, defaultHours: 8, category: 'cooling' },
  'Refrigerator': { watts: 150, defaultHours: 24, category: 'appliances' },
  'TV': { watts: 100, defaultHours: 5, category: 'entertainment' },
  'Fan': { watts: 75, defaultHours: 12, category: 'cooling' },
  'Water Heater': { watts: 2000, defaultHours: 2, category: 'heating' },
  'Washing Machine': { watts: 500, defaultHours: 1, category: 'appliances' },
  'Microwave': { watts: 1200, defaultHours: 0.5, category: 'cooking' },
  'Laptop': { watts: 50, defaultHours: 6, category: 'electronics' },
  'Desktop': { watts: 200, defaultHours: 6, category: 'electronics' },
  'Iron': { watts: 1000, defaultHours: 0.5, category: 'appliances' },
  'Router': { watts: 10, defaultHours: 24, category: 'electronics' },
  'Lights': { watts: 60, defaultHours: 6, category: 'lighting' }
};

// Calculate electricity CO2 emissions
const calculateElectricityCO2 = (unitsKWh) => {
  return unitsKWh * EMISSION_FACTORS.electricity;
};

// Calculate transport CO2 emissions (annual)
const calculateTransportCO2 = (mode, kmPerDay, fuelType = 'none') => {
  const key = mode === 'car' || mode === 'bike' ? `${mode}_${fuelType}` : mode;
  const dailyCO2 = EMISSION_FACTORS.transport[key] * kmPerDay;
  return dailyCO2 * 365;
};

// Calculate diet CO2 emissions (annual)
const calculateDietCO2 = (dietType) => {
  return EMISSION_FACTORS.diet[dietType] || 0;
};

// Calculate shopping CO2 emissions (annual)
const calculateShoppingCO2 = (frequency, buyLocal = false) => {
  let emissions = EMISSION_FACTORS.shopping[frequency] || 0;
  if (buyLocal) {
    emissions *= 0.8; // 20% reduction for local buying
  }
  return emissions;
};

// Calculate water usage CO2 emissions (annual)
const calculateWaterCO2 = (showerMinutes, usesRainwater = false) => {
  let emissions = showerMinutes * EMISSION_FACTORS.water * 365;
  if (usesRainwater) {
    emissions *= 0.7; // 30% reduction for rainwater usage
  }
  return emissions;
};

// Calculate waste CO2 impact
const calculateWasteCO2 = (category, weightKg = 0.5) => {
  const factor = EMISSION_FACTORS.waste[category] || 0;
  return weightKg * factor;
};

// Estimate appliance breakdown for old bills
const estimateApplianceBreakdown = (totalUnits, userAppliances) => {
  let totalEstimated = 0;
  const estimates = [];

  // Calculate theoretical consumption for each appliance
  userAppliances.forEach(appliance => {
    const appData = APPLIANCE_DATABASE[appliance.name];
    if (!appData) return;

    const hours = appliance.avgHoursPerDay || appData.defaultHours;
    const quantity = appliance.quantity || 1;
    
    const dailyKWh = (appData.watts * hours * quantity) / 1000;
    const monthlyKWh = dailyKWh * 30;
    
    estimates.push({
      appliance: appliance.name,
      estimatedUnits: monthlyKWh,
      watts: appData.watts,
      hoursPerDay: hours,
      quantity: quantity,
      category: appData.category
    });
    
    totalEstimated += monthlyKWh;
  });

  // Normalize to actual total units
  const scaleFactor = totalUnits / totalEstimated;
  
  const breakdown = estimates.map(item => ({
    appliance: item.appliance,
    estimatedUnits: Math.round(item.estimatedUnits * scaleFactor * 100) / 100,
    percentage: Math.round((item.estimatedUnits * scaleFactor / totalUnits) * 100 * 100) / 100,
    estimatedCO2: Math.round(item.estimatedUnits * scaleFactor * EMISSION_FACTORS.electricity * 100) / 100,
    category: item.category
  }));

  return breakdown;
};

// Generate energy-saving recommendations based on usage
const generateEnergyRecommendations = (breakdown, totalUnits) => {
  const recommendations = [];
  
  // High AC usage
  const acUsage = breakdown.find(item => item.appliance === 'AC');
  if (acUsage && acUsage.percentage > 40) {
    recommendations.push({
      appliance: 'AC',
      tip: 'Set AC to 24°C and use timer function. Clean filters monthly.',
      potentialSavings: Math.round(acUsage.estimatedCO2 * 0.2 * 100) / 100,
      priority: 'high'
    });
  }
  
  // High water heater usage
  const heaterUsage = breakdown.find(item => item.appliance === 'Water Heater');
  if (heaterUsage && heaterUsage.percentage > 20) {
    recommendations.push({
      appliance: 'Water Heater',
      tip: 'Install low-flow showerheads and fix any leaks. Use cold water for washing.',
      potentialSavings: Math.round(heaterUsage.estimatedCO2 * 0.15 * 100) / 100,
      priority: 'high'
    });
  }
  
  // General recommendations for high consumption
  if (totalUnits > 500) {
    recommendations.push({
      appliance: 'General',
      tip: 'Switch to LED bulbs and unplug devices when not in use.',
      potentialSavings: Math.round(totalUnits * EMISSION_FACTORS.electricity * 0.1 * 100) / 100,
      priority: 'medium'
    });
  }
  
  return recommendations;
};

// Calculate total carbon footprint from all sources
const calculateTotalCarbonFootprint = (energyCO2, transportCO2, lifestyleCO2, wasteCO2) => {
  // Note: wasteCO2 can be positive (saved) or negative (emitted)
  return energyCO2 + transportCO2 + lifestyleCO2 + wasteCO2;
};

// Compare to national average (India: 1900 kg/year)
const compareToAverage = (totalCO2) => {
  const averageEmission = 1900;
  const percentage = ((totalCO2 - averageEmission) / averageEmission) * 100;
  
  let category;
  if (percentage < -30) category = 'excellent';
  else if (percentage < 0) category = 'good';
  else if (percentage < 20) category = 'average';
  else if (percentage < 50) category = 'needs_improvement';
  else category = 'critical';
  
  return {
    percentage: Math.round(percentage * 100) / 100,
    category,
    average: averageEmission
  };
};

// Generate personalized recommendations
const generateCarbonRecommendations = (breakdown, totalCO2) => {
  const recommendations = [];
  
  // Energy recommendations
  if (breakdown.energy > 500) {
    recommendations.push({
      category: 'Energy',
      action: 'Switch to LED bulbs and unplug devices when not in use',
      potentialSavings: 100,
      priority: 'high'
    });
  }
  
  if (breakdown.energy > 800) {
    recommendations.push({
      category: 'Energy',
      action: 'Consider energy-efficient appliances or solar panels',
      potentialSavings: 200,
      priority: 'high'
    });
  }
  
  // Transport recommendations
  if (breakdown.transport > 1000) {
    recommendations.push({
      category: 'Transport',
      action: 'Try carpooling or public transport 2 days a week',
      potentialSavings: 200,
      priority: 'high'
    });
  }
  
  // Diet recommendations
  if (breakdown.diet > 2000) {
    recommendations.push({
      category: 'Diet',
      action: 'Reduce meat consumption by 1 meal per week',
      potentialSavings: 150,
      priority: 'medium'
    });
  }
  
  // Waste recommendations
  if (breakdown.waste < 0) {
    recommendations.push({
      category: 'Waste',
      action: 'Increase recycling and composting',
      potentialSavings: 100,
      priority: 'medium'
    });
  }
  
  return recommendations;
};

module.exports = {
  EMISSION_FACTORS,
  APPLIANCE_DATABASE,
  calculateElectricityCO2,
  calculateTransportCO2,
  calculateDietCO2,
  calculateShoppingCO2,
  calculateWaterCO2,
  calculateWasteCO2,
  estimateApplianceBreakdown,
  generateEnergyRecommendations,
  calculateTotalCarbonFootprint,
  compareToAverage,
  generateCarbonRecommendations
};