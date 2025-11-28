const CarbonFootprint = require('../models/CarbonFootprint');
const Bill = require('../models/Bill');
const Lifestyle = require('../models/Lifestyle');
const Waste = require('../models/Waste');
const User = require('../models/User');
const { 
  calculateTotalCarbonFootprint, 
  compareToAverage, 
  generateCarbonRecommendations 
} = require('../utils/calculations');
const { asyncHandler } = require('../middleware/error');

// @desc    Calculate total carbon footprint
// @route   POST /api/carbon/calculate
// @access  Private
const calculateFootprint = asyncHandler(async (req, res) => {
  try {
    // Get user's data
    const [bills, lifestyle, wasteEntries] = await Promise.all([
      Bill.find({ user: req.user._id }),
      Lifestyle.findOne({ user: req.user._id }),
      Waste.find({ user: req.user._id })
    ]);

    if (bills.length === 0 && !lifestyle && wasteEntries.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No data found. Please upload bills, complete lifestyle quiz, or classify waste first.'
      });
    }

    // Calculate totals from each category
    const energyCO2 = bills.reduce((sum, bill) => sum + bill.totalCO2Emission, 0);
    const transportCO2 = lifestyle ? lifestyle.breakdown.transport : 0;
    const dietCO2 = lifestyle ? lifestyle.breakdown.diet : 0;
    const shoppingCO2 = lifestyle ? lifestyle.breakdown.shopping : 0;
    const waterCO2 = lifestyle ? lifestyle.breakdown.water : 0;
    const lifestyleCO2 = transportCO2 + dietCO2 + shoppingCO2 + waterCO2;
    const wasteCO2 = wasteEntries.reduce((sum, waste) => sum + waste.co2Impact, 0);

    // Total carbon footprint
    // Include transport emissions explicitly to match utility signature
    const totalCO2 = calculateTotalCarbonFootprint(energyCO2, transportCO2, lifestyleCO2, wasteCO2);

    // Create period range
    const now = new Date();
    const sixMonthsAgo = new Date(now.getTime() - (6 * 30 * 24 * 60 * 60 * 1000));

    // Check if existing footprint record exists for this period
    let existingFootprint = await CarbonFootprint.findOne({
      user: req.user._id,
      periodStart: { $lte: sixMonthsAgo },
      periodEnd: { $gte: now }
    });

    const footprintData = {
      user: req.user._id,
      bills: bills.map(b => b._id),
      lifestyle: lifestyle ? lifestyle._id : null,
      wasteEntries: wasteEntries.map(w => w._id),
      totalCO2,
      breakdown: {
        energy: energyCO2,
        transport: transportCO2,
        lifestyle: dietCO2 + shoppingCO2 + waterCO2,
        waste: wasteCO2
      },
      periodStart: sixMonthsAgo,
      periodEnd: now
    };

    if (existingFootprint) {
      // Update existing footprint
      Object.assign(existingFootprint, footprintData);
      await existingFootprint.save();
    } else {
      // Create new footprint
      existingFootprint = await CarbonFootprint.create(footprintData);
    }

    // Populate the response
    await existingFootprint.populate([
      { path: 'bills', select: 'totalUnits totalCO2Emission billingPeriod' },
      { path: 'lifestyle', select: 'breakdown totalCO2Emission' },
      { path: 'wasteEntries', select: 'classification co2Impact createdAt' }
    ]);

    res.status(200).json({
      success: true,
      message: 'Carbon footprint calculated successfully',
      data: existingFootprint
    });

  } catch (error) {
    console.error('Carbon footprint calculation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to calculate carbon footprint'
    });
  }
});

// @desc    Get current carbon footprint
// @route   GET /api/carbon
// @access  Private
const getFootprint = asyncHandler(async (req, res) => {
  const footprint = await CarbonFootprint.findOne({ user: req.user._id })
    .sort({ createdAt: -1 })
    .populate([
      { path: 'bills', select: 'totalUnits totalCO2Emission billingPeriod billType' },
      { path: 'lifestyle', select: 'breakdown totalCO2Emission' },
      { path: 'wasteEntries', select: 'classification co2Impact createdAt' }
    ]);

  if (!footprint) {
    return res.status(404).json({
      success: false,
      message: 'No carbon footprint data found. Please calculate your footprint first.'
    });
  }

  res.status(200).json({
    success: true,
    data: footprint
  });
});

// @desc    Get carbon footprint history
// @route   GET /api/carbon/history
// @access  Private
const getHistory = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const history = await CarbonFootprint.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select('totalCO2 breakdown comparedToAverage createdAt');

  const total = await CarbonFootprint.countDocuments({ user: req.user._id });

  res.status(200).json({
    success: true,
    data: {
      history,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    }
  });
});

// @desc    Get carbon reduction tips
// @route   GET /api/carbon/tips
// @access  Private
const getTips = asyncHandler(async (req, res) => {
  const footprint = await CarbonFootprint.findOne({ user: req.user._id })
    .sort({ createdAt: -1 });

  if (!footprint) {
    return res.status(404).json({
      success: false,
      message: 'No carbon footprint data found'
    });
  }

  // Generate additional tips based on user's highest emission categories
  const additionalTips = [];
  const breakdown = footprint.breakdown;

  // Find the highest emission category
  const categories = [
    { name: 'Energy', value: breakdown.energy },
    { name: 'Transport', value: breakdown.transport },
    { name: 'Diet', value: breakdown.lifestyle },
    { name: 'Waste', value: Math.abs(breakdown.waste) }
  ];

  const highestCategory = categories.reduce((prev, current) => 
    prev.value > current.value ? prev : current
  );

  // Add category-specific tips
  if (highestCategory.name === 'Energy') {
    additionalTips.push(
      {
        category: 'Energy',
        action: 'Switch to renewable energy provider if available in your area',
        potentialSavings: 300,
        priority: 'high'
      },
      {
        category: 'Energy',
        action: 'Install a smart thermostat to optimize heating and cooling',
        potentialSavings: 150,
        priority: 'medium'
      }
    );
  } else if (highestCategory.name === 'Transport') {
    additionalTips.push(
      {
        category: 'Transport',
        action: 'Combine errands into one trip to reduce driving',
        potentialSavings: 100,
        priority: 'medium'
      },
      {
        category: 'Transport',
        action: 'Work from home one day per week if possible',
        potentialSavings: 200,
        priority: 'high'
      }
    );
  } else if (highestCategory.name === 'Diet') {
    additionalTips.push(
      {
        category: 'Diet',
        action: 'Participate in "Meatless Monday" to reduce meat consumption',
        potentialSavings: 100,
        priority: 'medium'
      },
      {
        category: 'Diet',
        action: 'Buy seasonal and local produce to reduce food miles',
        potentialSavings: 50,
        priority: 'low'
      }
    );
  }

  // Combine existing recommendations with additional tips
  const allTips = [...footprint.recommendations, ...additionalTips];

  res.status(200).json({
    success: true,
    data: {
      totalCO2: footprint.totalCO2,
      category: highestCategory.name,
      tips: allTips.slice(0, 6) // Return top 6 tips
    }
  });
});

// @desc    Get carbon footprint comparison with friends (mock data)
// @route   GET /api/carbon/compare
// @access  Private
const getComparison = asyncHandler(async (req, res) => {
  const userFootprint = await CarbonFootprint.findOne({ user: req.user._id })
    .sort({ createdAt: -1 });

  if (!userFootprint) {
    return res.status(404).json({
      success: false,
      message: 'No carbon footprint data found'
    });
  }

  // Mock comparison data (in real app, this would be from friends/followers)
  const mockComparisons = [
    {
      name: 'Eco Friend 1',
      totalCO2: userFootprint.totalCO2 * 0.8,
      avatar: '🌱',
      rank: 1
    },
    {
      name: 'You',
      totalCO2: userFootprint.totalCO2,
      avatar: req.user.avatar || '👤',
      rank: 2
    },
    {
      name: 'Eco Friend 2',
      totalCO2: userFootprint.totalCO2 * 1.2,
      avatar: '🌿',
      rank: 3
    },
    {
      name: 'Eco Friend 3',
      totalCO2: userFootprint.totalCO2 * 1.5,
      avatar: '🍃',
      rank: 4
    }
  ];

  // Sort by total CO2 (ascending - lower is better)
  mockComparisons.sort((a, b) => a.totalCO2 - b.totalCO2);

  // Update ranks
  mockComparisons.forEach((item, index) => {
    item.rank = index + 1;
  });

  res.status(200).json({
    success: true,
    data: {
      userRank: 2,
      totalParticipants: 4,
      comparisons: mockComparisons
    }
  });
});

module.exports = {
  calculateFootprint,
  getFootprint,
  getHistory,
  getTips,
  getComparison
};