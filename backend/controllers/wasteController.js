const Waste = require('../models/Waste');
const User = require('../models/User');
const { classifyWasteImage, cleanupImage, getDisposalTip, calculateCO2Impact } = require('../utils/gemini');
const { asyncHandler } = require('../middleware/error');
const path = require('path');

// @desc    Classify waste image using AI
// @route   POST /api/waste/classify
// @access  Private
const classifyWaste = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Please upload an image file'
    });
  }

  const imagePath = req.file.path;
  
  try {
    // Call Gemini API for classification
    const classification = await classifyWasteImage(imagePath);
    
    // Calculate CO2 impact
    const co2Impact = calculateCO2Impact(classification.category, 0.5); // Default 0.5kg weight
    
    // Get disposal tip
    const disposalTip = getDisposalTip(classification.category);
    
    // Create waste record
    const waste = await Waste.create({
      user: req.user._id,
      imageUrl: imagePath,
      classification: classification,
      estimatedWeight: 0.5,
      co2Impact: co2Impact,
      disposalTip: disposalTip
    });

    // Award eco points to user
    const pointsEarned = 5;
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 
        ecoPoints: pointsEarned,
        totalCO2Saved: Math.max(0, co2Impact) // Only add positive savings
      }
    });

    // Check and award badges
    const user = await User.findById(req.user._id);
    user.checkBadges();
    await user.save();

    // Populate user data for response
    await waste.populate('user', 'name ecoPoints');

    // Include transient flags (e.g., fallback/model) from the live classification response
    const responseClassification = {
      category: waste.classification.category,
      confidence: waste.classification.confidence,
      specificType: waste.classification.specificType,
      reasoning: classification.reasoning || undefined,
      fallback: !!classification.fallback,
      model: classification.model || undefined
    };

    res.status(201).json({
      success: true,
      message: `Waste classified successfully! You earned ${pointsEarned} eco points!`,
      data: {
        waste: {
          _id: waste._id,
          imageUrl: waste.imageUrl,
          classification: responseClassification,
          estimatedWeight: waste.estimatedWeight,
          co2Impact: waste.co2Impact,
          disposalTip: waste.disposalTip,
          classifiedAt: waste.createdAt
        },
        userStats: {
          ecoPoints: user.ecoPoints,
          totalCO2Saved: user.totalCO2Saved,
          badges: user.badges
        }
      }
    });

  } catch (error) {
    // Clean up uploaded file on error
    cleanupImage(imagePath);
    
    console.error('Waste classification error:', error);
    
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to classify waste image'
    });
  }
});

// @desc    Get user's waste classification history
// @route   GET /api/waste
// @access  Private
const getWasteHistory = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const wasteHistory = await Waste.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select('imageUrl classification estimatedWeight co2Impact disposalTip createdAt');

  const total = await Waste.countDocuments({ user: req.user._id });

  res.status(200).json({
    success: true,
    data: {
      wasteHistory,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    }
  });
});

// @desc    Get waste statistics
// @route   GET /api/waste/stats
// @access  Private
const getWasteStats = asyncHandler(async (req, res) => {
  // Get all waste entries for the user
  const wasteEntries = await Waste.find({ user: req.user._id });
  
  const totalItems = wasteEntries.length;
  
  if (totalItems === 0) {
    return res.status(200).json({
      success: true,
      data: {
        totalItems: 0,
        byCategory: {
          recyclable: 0,
          compostable: 0,
          landfill: 0,
          hazardous: 0
        },
        totalWeight: 0,
        totalCO2Impact: 0,
        totalCO2Saved: 0,
        totalCO2Emitted: 0,
        recyclingRate: 0,
        averageConfidence: 0
      }
    });
  }

  // Calculate statistics by category
  const byCategory = {
    recyclable: wasteEntries.filter(w => w.classification.category === 'recyclable').length,
    compostable: wasteEntries.filter(w => w.classification.category === 'compostable').length,
    landfill: wasteEntries.filter(w => w.classification.category === 'landfill').length,
    hazardous: wasteEntries.filter(w => w.classification.category === 'hazardous').length
  };

  // Calculate totals
  const totalWeight = wasteEntries.reduce((sum, w) => sum + w.estimatedWeight, 0);
  const totalCO2Impact = wasteEntries.reduce((sum, w) => sum + w.co2Impact, 0);
  const totalCO2Saved = wasteEntries.filter(w => w.co2Impact > 0).reduce((sum, w) => sum + w.co2Impact, 0);
  const totalCO2Emitted = wasteEntries.filter(w => w.co2Impact < 0).reduce((sum, w) => sum + Math.abs(w.co2Impact), 0);
  
  // Calculate recycling rate
  const recyclingRate = ((byCategory.recyclable + byCategory.compostable) / totalItems) * 100;
  
  // Calculate average confidence
  const averageConfidence = wasteEntries.reduce((sum, w) => sum + w.classification.confidence, 0) / totalItems;

  // Get monthly trend (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  
  const monthlyTrend = await Waste.aggregate([
    {
      $match: {
        user: req.user._id,
        createdAt: { $gte: sixMonthsAgo }
      }
    },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        },
        count: { $sum: 1 },
        co2Impact: { $sum: '$co2Impact' }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1 }
    }
  ]);

  res.status(200).json({
    success: true,
    data: {
      totalItems,
      byCategory,
      totalWeight: Math.round(totalWeight * 100) / 100,
      totalCO2Impact: Math.round(totalCO2Impact * 100) / 100,
      totalCO2Saved: Math.round(totalCO2Saved * 100) / 100,
      totalCO2Emitted: Math.round(totalCO2Emitted * 100) / 100,
      recyclingRate: Math.round(recyclingRate * 100) / 100,
      averageConfidence: Math.round(averageConfidence * 100) / 100,
      monthlyTrend
    }
  });
});

// @desc    Get single waste classification
// @route   GET /api/waste/:id
// @access  Private
const getWasteById = asyncHandler(async (req, res) => {
  const waste = await Waste.findOne({
    _id: req.params.id,
    user: req.user._id
  }).populate('user', 'name email');

  if (!waste) {
    return res.status(404).json({
      success: false,
      message: 'Waste classification not found'
    });
  }

  res.status(200).json({
    success: true,
    data: waste
  });
});

// @desc    Delete waste classification
// @route   DELETE /api/waste/:id
// @access  Private
const deleteWaste = asyncHandler(async (req, res) => {
  const waste = await Waste.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!waste) {
    return res.status(404).json({
      success: false,
      message: 'Waste classification not found'
    });
  }

  // Clean up image file
  cleanupImage(waste.imageUrl);

  // Remove CO2 impact from user's total
  if (waste.co2Impact > 0) {
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 
        totalCO2Saved: -waste.co2Impact,
        ecoPoints: -5 // Remove points for deleted classification
      }
    });
  }

  await waste.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Waste classification deleted successfully'
  });
});

module.exports = {
  classifyWaste,
  getWasteHistory,
  getWasteStats,
  getWasteById,
  deleteWaste
};