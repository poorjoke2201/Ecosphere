const Lifestyle = require('../models/Lifestyle');
const { calculateTransportCO2, calculateDietCO2, calculateShoppingCO2, calculateWaterCO2 } = require('../utils/calculations');
const { asyncHandler } = require('../middleware/error');
const { validationResult } = require('express-validator');

// Quiz questions structure
const QUIZ_QUESTIONS = {
  transport: {
    title: "How do you get around?",
    questions: [
      {
        id: "primaryMode",
        question: "What is your primary mode of transportation?",
        type: "select",
        options: [
          { value: "car", label: "Car" },
          { value: "bike", label: "Motorcycle" },
          { value: "public_transport", label: "Bus/Metro" },
          { value: "walk", label: "Walking" },
          { value: "cycle", label: "Bicycle" }
        ],
        required: true
      },
      {
        id: "kmPerDay",
        question: "How many kilometers do you travel per day?",
        type: "number",
        min: 0,
        max: 200,
        unit: "km",
        required: true
      },
      {
        id: "fuelType",
        question: "What type of fuel does your vehicle use?",
        type: "select",
        options: [
          { value: "petrol", label: "Petrol" },
          { value: "diesel", label: "Diesel" },
          { value: "electric", label: "Electric" },
          { value: "cng", label: "CNG" }
        ],
        condition: "primaryMode === 'car' || primaryMode === 'bike'",
        required: false
      }
    ]
  },
  diet: {
    title: "What's on your plate?",
    questions: [
      {
        id: "type",
        question: "Which best describes your diet?",
        type: "select",
        options: [
          { value: "vegan", label: "Vegan (no animal products)" },
          { value: "vegetarian", label: "Vegetarian (no meat)" },
          { value: "pescatarian", label: "Pescatarian (fish only)" },
          { value: "meat_eater", label: "Meat eater" }
        ],
        required: true
      }
    ]
  },
  shopping: {
    title: "How do you shop?",
    questions: [
      {
        id: "clothingFrequency",
        question: "How often do you buy new clothes?",
        type: "select",
        options: [
          { value: "rarely", label: "Rarely (less than once a year)" },
          { value: "monthly", label: "Monthly" },
          { value: "weekly", label: "Weekly" },
          { value: "daily", label: "Daily" }
        ],
        required: true
      },
      {
        id: "buyLocal",
        question: "Do you try to buy local products when possible?",
        type: "boolean",
        required: false
      }
    ]
  },
  wasteHabits: {
    title: "How do you handle waste?",
    questions: [
      {
        id: "recyclesRegularly",
        question: "Do you regularly recycle?",
        type: "boolean",
        required: false
      },
      {
        id: "compostsWaste",
        question: "Do you compost organic waste?",
        type: "boolean",
        required: false
      },
      {
        id: "usesReusables",
        question: "Do you use reusable bags, bottles, and containers?",
        type: "boolean",
        required: false
      }
    ]
  },
  waterUsage: {
    title: "How do you use water?",
    questions: [
      {
        id: "showerMinutes",
        question: "How long is your average shower?",
        type: "number",
        min: 1,
        max: 60,
        unit: "minutes",
        required: true
      },
      {
        id: "usesRainwater",
        question: "Do you collect and use rainwater?",
        type: "boolean",
        required: false
      }
    ]
  }
};

// @desc    Get quiz questions
// @route   GET /api/lifestyle/questions
// @access  Private
const getQuestions = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: QUIZ_QUESTIONS
  });
});

// @desc    Submit lifestyle quiz
// @route   POST /api/lifestyle
// @access  Private
const submitQuiz = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { transport, diet, shopping, wasteHabits, waterUsage } = req.body;

  // Check if user already has lifestyle data
  const existingLifestyle = await Lifestyle.findOne({ user: req.user._id });
  if (existingLifestyle) {
    // Update existing record
    existingLifestyle.transport = transport;
    existingLifestyle.diet = diet;
    existingLifestyle.shopping = shopping;
    existingLifestyle.wasteHabits = wasteHabits;
    existingLifestyle.waterUsage = waterUsage;
    
    await existingLifestyle.save();
    
    res.status(200).json({
      success: true,
      message: 'Lifestyle quiz updated successfully!',
      data: {
        totalCO2Emission: existingLifestyle.totalCO2Emission,
        breakdown: existingLifestyle.breakdown
      }
    });
  } else {
    // Create new record
    const lifestyle = await Lifestyle.create({
      user: req.user._id,
      transport,
      diet,
      shopping,
      wasteHabits,
      waterUsage
    });

    // Award eco points for first completion
    await req.user.addEcoPoints(20);

    res.status(201).json({
      success: true,
      message: 'Lifestyle quiz completed successfully! You earned 20 eco points!',
      data: {
        totalCO2Emission: lifestyle.totalCO2Emission,
        breakdown: lifestyle.breakdown
      }
    });
  }
});

// @desc    Get user's lifestyle data
// @route   GET /api/lifestyle
// @access  Private
const getLifestyleData = asyncHandler(async (req, res) => {
  const lifestyle = await Lifestyle.findOne({ user: req.user._id });
  
  if (!lifestyle) {
    return res.status(404).json({
      success: false,
      message: 'No lifestyle data found. Please complete the quiz first.'
    });
  }

  res.status(200).json({
    success: true,
    data: lifestyle
  });
});

// @desc    Get lifestyle statistics
// @route   GET /api/lifestyle/stats
// @access  Private
const getLifestyleStats = asyncHandler(async (req, res) => {
  const lifestyle = await Lifestyle.findOne({ user: req.user._id });
  
  if (!lifestyle) {
    return res.status(200).json({
      success: true,
      data: {
        hasData: false,
        averageEmissions: {
          transport: 1500,
          diet: 1900,
          shopping: 300,
          water: 1800
        }
      }
    });
  }

  // Get comparison data (average emissions)
  const averageEmissions = {
    transport: 1500, // kg CO2/year
    diet: 1900,      // kg CO2/year
    shopping: 300,   // kg CO2/year
    water: 1800      // kg CO2/year
  };

  const comparison = {
    transport: Math.round(((lifestyle.breakdown.transport - averageEmissions.transport) / averageEmissions.transport) * 100),
    diet: Math.round(((lifestyle.breakdown.diet - averageEmissions.diet) / averageEmissions.diet) * 100),
    shopping: Math.round(((lifestyle.breakdown.shopping - averageEmissions.shopping) / averageEmissions.shopping) * 100),
    water: Math.round(((lifestyle.breakdown.water - averageEmissions.water) / averageEmissions.water) * 100)
  };

  res.status(200).json({
    success: true,
    data: {
      hasData: true,
      totalEmissions: lifestyle.totalCO2Emission,
      breakdown: lifestyle.breakdown,
      averageEmissions,
      comparison
    }
  });
});

// @desc    Delete lifestyle data
// @route   DELETE /api/lifestyle
// @access  Private
const deleteLifestyleData = asyncHandler(async (req, res) => {
  const lifestyle = await Lifestyle.findOne({ user: req.user._id });
  
  if (!lifestyle) {
    return res.status(404).json({
      success: false,
      message: 'No lifestyle data found'
    });
  }

  await lifestyle.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Lifestyle data deleted successfully'
  });
});

module.exports = {
  getQuestions,
  submitQuiz,
  getLifestyleData,
  getLifestyleStats,
  deleteLifestyleData
};