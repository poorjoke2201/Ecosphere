// Common appliance power ratings (in Watts) and typical usage
const APPLIANCE_DATABASE = {
  'AC': { watts: 1500, defaultHours: 8 },
  'Refrigerator': { watts: 150, defaultHours: 24 },
  'Washing Machine': { watts: 500, defaultHours: 1 },
  'TV': { watts: 100, defaultHours: 5 },
  'Fan': { watts: 75, defaultHours: 12 },
  'Light Bulbs': { watts: 60, defaultHours: 6 },
  'Water Heater': { watts: 2000, defaultHours: 2 },
  'Microwave': { watts: 1200, defaultHours: 0.5 },
  'Laptop': { watts: 50, defaultHours: 6 },
  'Desktop Computer': { watts: 200, defaultHours: 6 },
  'Iron': { watts: 1000, defaultHours: 0.5 },
  'Mixer/Grinder': { watts: 500, defaultHours: 0.5 },
  'Router': { watts: 10, defaultHours: 24 }
};

// Calculate estimated consumption for old bills
const estimateApplianceBreakdown = (totalUnits, userAppliances) => {
  // userAppliances format: [{ name: 'AC', quantity: 2, avgHoursPerDay: 8 }]
  
  let totalEstimatedUnits = 0;
  const estimates = [];
  
  // Calculate theoretical consumption for each appliance
  userAppliances.forEach(appliance => {
    const applianceData = APPLIANCE_DATABASE[appliance.name];
    if (!applianceData) return;
    
    const hours = appliance.avgHoursPerDay || applianceData.defaultHours;
    const quantity = appliance.quantity || 1;
    
    // Daily consumption in kWh
    const dailyKWh = (applianceData.watts * hours * quantity) / 1000;
    // Monthly consumption (assuming 30 days)
    const monthlyKWh = dailyKWh * 30;
    
    estimates.push({
      appliance: appliance.name,
      estimatedUnits: monthlyKWh,
      watts: applianceData.watts,
      hoursPerDay: hours,
      quantity: quantity
    });
    
    totalEstimatedUnits += monthlyKWh;
  });
  
  // Normalize to actual total units (in case estimates don't match)
  const scaleFactor = totalUnits / totalEstimatedUnits;
  
  const breakdown = estimates.map(item => ({
    appliance: item.appliance,
    estimatedUnits: item.estimatedUnits * scaleFactor,
    percentage: ((item.estimatedUnits * scaleFactor) / totalUnits) * 100,
    estimatedCO2: (item.estimatedUnits * scaleFactor) * 0.82 // kg CO2
  }));
  
  return breakdown;
};

// Analyze smart bill hourly data to detect appliances
const analyzeSmartBill = (hourlyData) => {
  // hourlyData format: [{ hour: 0, consumption: 2.5 }, ...]
  
  const breakdown = [];
  let baseLoad = 0;
  
  // Calculate base load (minimum consumption - always-on devices)
  const sortedConsumption = hourlyData.map(h => h.consumption).sort((a, b) => a - b);
  baseLoad = sortedConsumption[0] || 0;
  
  // Detect patterns
  const nightHours = hourlyData.filter(h => h.hour >= 22 || h.hour <= 6);
  const dayHours = hourlyData.filter(h => h.hour > 6 && h.hour < 22);
  
  const avgNightConsumption = nightHours.reduce((sum, h) => sum + h.consumption, 0) / nightHours.length;
  const avgDayConsumption = dayHours.reduce((sum, h) => sum + h.consumption, 0) / dayHours.length;
  
  // Estimate appliances based on consumption patterns
  breakdown.push({
    appliance: 'Always-On Devices',
    estimatedUnits: baseLoad * 24,
    percentage: (baseLoad * 24 / hourlyData.reduce((sum, h) => sum + h.consumption, 0)) * 100,
    estimatedCO2: baseLoad * 24 * 0.82
  });
  
  if (avgDayConsumption > avgNightConsumption * 1.5) {
    const acUsage = (avgDayConsumption - avgNightConsumption) * 16; // 16 day hours
    breakdown.push({
      appliance: 'AC/Cooling',
      estimatedUnits: acUsage,
      percentage: (acUsage / hourlyData.reduce((sum, h) => sum + h.consumption, 0)) * 100,
      estimatedCO2: acUsage * 0.82
    });
  }
  
  // Peak detection (high consumption spikes = water heater, washing machine)
  const peakHours = hourlyData.filter(h => h.consumption > avgDayConsumption * 1.3);
  if (peakHours.length > 0) {
    const peakUsage = peakHours.reduce((sum, h) => sum + (h.consumption - avgDayConsumption), 0);
    breakdown.push({
      appliance: 'High Power Appliances',
      estimatedUnits: peakUsage,
      percentage: (peakUsage / hourlyData.reduce((sum, h) => sum + h.consumption, 0)) * 100,
      estimatedCO2: peakUsage * 0.82
    });
  }
  
  return breakdown;
};

// Get appliance recommendations based on usage
const getApplianceRecommendations = (breakdown) => {
  const recommendations = [];
  
  breakdown.forEach(item => {
    if (item.appliance === 'AC' && item.percentage > 40) {
      recommendations.push({
        appliance: item.appliance,
        tip: 'Set AC to 24°C and use a timer. This can save up to 30% energy.',
        potentialSavings: item.estimatedUnits * 0.3
      });
    }
    
    if (item.appliance === 'Water Heater' && item.estimatedUnits > 100) {
      recommendations.push({
        appliance: item.appliance,
        tip: 'Install a solar water heater or reduce heating temperature.',
        potentialSavings: item.estimatedUnits * 0.5
      });
    }
    
    if (item.appliance === 'Refrigerator') {
      recommendations.push({
        appliance: item.appliance,
        tip: 'Keep fridge at 3-4°C and freezer at -18°C. Defrost regularly.',
        potentialSavings: item.estimatedUnits * 0.1
      });
    }
  });
  
  return recommendations;
};

module.exports = {
  APPLIANCE_DATABASE,
  estimateApplianceBreakdown,
  analyzeSmartBill,
  getApplianceRecommendations
};