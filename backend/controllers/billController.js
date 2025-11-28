const Bill = require('../models/Bill');
const { calculateElectricityCO2, estimateApplianceBreakdown, generateEnergyRecommendations } = require('../utils/calculations');
const { asyncHandler } = require('../middleware/error');
const { validationResult } = require('express-validator');

// @desc    Upload electricity bill
// @route   POST /api/bills
// @access  Private
const uploadBill = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { billType, totalUnits, billAmount, billingPeriod, appliances, hourlyData } = req.body;

  // Validate billing period
  if (new Date(billingPeriod.endDate) <= new Date(billingPeriod.startDate)) {
    return res.status(400).json({
      success: false,
      message: 'End date must be after start date'
    });
  }

  let applianceBreakdown = [];
  let recommendations = [];

  // Process based on bill type
  if (billType === 'old') {
    if (!appliances || appliances.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one appliance for old bill type'
      });
    }

    // Validate appliance data
    for (const appliance of appliances) {
      if (!appliance.name || appliance.quantity <= 0 || appliance.avgHoursPerDay < 0 || appliance.avgHoursPerDay > 24) {
        return res.status(400).json({
          success: false,
          message: 'Invalid appliance data'
        });
      }
    }

    // Estimate appliance breakdown
    applianceBreakdown = estimateApplianceBreakdown(totalUnits, appliances);
    recommendations = generateEnergyRecommendations(applianceBreakdown, totalUnits);
  }

  // Calculate total CO2 emission
  const totalCO2Emission = calculateElectricityCO2(totalUnits);

  // Create bill record
  const bill = await Bill.create({
    user: req.user._id,
    billType,
    totalUnits,
    billAmount: billAmount || 0,
    billingPeriod,
    appliances: appliances || [],
    hourlyData: hourlyData || [],
    applianceBreakdown,
    totalCO2Emission,
    recommendations
  });

  // Award eco points to user
  await req.user.addEcoPoints(10);

  res.status(201).json({
    success: true,
    message: 'Bill uploaded successfully! You earned 10 eco points!',
    data: {
      bill: {
        _id: bill._id,
        billType: bill.billType,
        totalUnits: bill.totalUnits,
        totalCO2Emission: bill.totalCO2Emission,
        applianceBreakdown: bill.applianceBreakdown,
        recommendations: bill.recommendations,
        billingPeriod: bill.billingPeriod,
        uploadedAt: bill.createdAt
      },
      userStats: {
        ecoPoints: req.user.ecoPoints + 10,
        totalCO2Saved: req.user.totalCO2Saved
      }
    }
  });
});

// @desc    Get user's bills
// @route   GET /api/bills
// @access  Private
const getBills = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const bills = await Bill.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select('billType totalUnits totalCO2Emission billingPeriod createdAt');

  const total = await Bill.countDocuments({ user: req.user._id });

  // Calculate statistics
  const stats = await Bill.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: null,
        totalUnits: { $sum: '$totalUnits' },
        totalCO2: { $sum: '$totalCO2Emission' },
        averageUnits: { $avg: '$totalUnits' },
        averageCO2: { $avg: '$totalCO2Emission' }
      }
    }
  ]);

  res.status(200).json({
    success: true,
    data: {
      bills,
      stats: stats[0] || {
        totalUnits: 0,
        totalCO2: 0,
        averageUnits: 0,
        averageCO2: 0
      },
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    }
  });
});

// @desc    Get single bill
// @route   GET /api/bills/:id
// @access  Private
const getBillById = asyncHandler(async (req, res) => {
  const bill = await Bill.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!bill) {
    return res.status(404).json({
      success: false,
      message: 'Bill not found'
    });
  }

  res.status(200).json({
    success: true,
    data: bill
  });
});

// @desc    Delete bill
// @route   DELETE /api/bills/:id
// @access  Private
const deleteBill = asyncHandler(async (req, res) => {
  const bill = await Bill.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!bill) {
    return res.status(404).json({
      success: false,
      message: 'Bill not found'
    });
  }

  await bill.deleteOne();

  // Remove eco points (but don't go below 0)
  const newPoints = Math.max(0, req.user.ecoPoints - 10);
  await User.findByIdAndUpdate(req.user._id, { ecoPoints: newPoints });

  res.status(200).json({
    success: true,
    message: 'Bill deleted successfully'
  });
});

// @desc    Get bill statistics
// @route   GET /api/bills/stats
// @access  Private
const getBillStats = asyncHandler(async (req, res) => {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const stats = await Bill.aggregate([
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
        totalUnits: { $sum: '$totalUnits' },
        totalCO2: { $sum: '$totalCO2Emission' },
        billCount: { $sum: 1 }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1 }
    }
  ]);

  // Format the response
  const monthlyStats = stats.map(stat => ({
    month: `${stat._id.year}-${String(stat._id.month).padStart(2, '0')}`,
    totalUnits: stat.totalUnits,
    totalCO2: stat.totalCO2,
    billCount: stat.billCount
  }));

  res.status(200).json({
    success: true,
    data: monthlyStats
  });
});

module.exports = {
  uploadBill,
  getBills,
  getBillById,
  deleteBill,
  getBillStats
};