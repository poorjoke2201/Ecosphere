const express = require('express');
const { body } = require('express-validator');
const {
  getQuestions,
  submitQuiz,
  getLifestyleData,
  getLifestyleStats,
  deleteLifestyleData
} = require('../controllers/lifestyleController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Validation rules for quiz submission
const quizValidation = [
  body('transport.primaryMode')
    .isIn(['car', 'bike', 'public_transport', 'walk', 'cycle'])
    .withMessage('Invalid primary mode of transport'),
  body('transport.kmPerDay')
    .isFloat({ min: 0, max: 200 })
    .withMessage('Daily distance must be between 0 and 200 km'),
  body('transport.fuelType')
    .optional()
    .isIn(['petrol', 'diesel', 'electric', 'cng', 'none'])
    .withMessage('Invalid fuel type'),
  body('diet.type')
    .isIn(['vegan', 'vegetarian', 'pescatarian', 'meat_eater'])
    .withMessage('Invalid diet type'),
  body('shopping.clothingFrequency')
    .isIn(['rarely', 'monthly', 'weekly', 'daily'])
    .withMessage('Invalid clothing frequency'),
  body('shopping.buyLocal')
    .optional()
    .isBoolean()
    .withMessage('Buy local must be a boolean'),
  body('wasteHabits.recyclesRegularly')
    .optional()
    .isBoolean()
    .withMessage('Recycles regularly must be a boolean'),
  body('wasteHabits.compostsWaste')
    .optional()
    .isBoolean()
    .withMessage('Composts waste must be a boolean'),
  body('wasteHabits.usesReusables')
    .optional()
    .isBoolean()
    .withMessage('Uses reusables must be a boolean'),
  body('waterUsage.showerMinutes')
    .isFloat({ min: 1, max: 120 })
    .withMessage('Shower minutes must be between 1 and 120'),
  body('waterUsage.usesRainwater')
    .optional()
    .isBoolean()
    .withMessage('Uses rainwater must be a boolean')
];

// Routes
router.get('/questions', protect, getQuestions);
router.post('/', protect, quizValidation, submitQuiz);
router.get('/', protect, getLifestyleData);
router.get('/stats', protect, getLifestyleStats);
router.delete('/', protect, deleteLifestyleData);

module.exports = router;