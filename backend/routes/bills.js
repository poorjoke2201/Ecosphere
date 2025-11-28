const express = require('express');
const { body } = require('express-validator');
const {
  uploadBill,
  getBills,
  getBillById,
  deleteBill,
  getBillStats
} = require('../controllers/billController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Validation rules for bill upload
const billValidation = [
  body('billType')
    .isIn(['old', 'smart'])
    .withMessage('Bill type must be either "old" or "smart"'),
  body('totalUnits')
    .isFloat({ min: 0 })
    .withMessage('Total units must be a positive number'),
  body('billAmount')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Bill amount must be a positive number'),
  body('billingPeriod.startDate')
    .isISO8601()
    .withMessage('Start date must be a valid date'),
  body('billingPeriod.endDate')
    .isISO8601()
    .withMessage('End date must be a valid date'),
  body('appliances')
    .optional()
    .isArray()
    .withMessage('Appliances must be an array'),
  body('appliances.*.name')
    .optional()
    .isIn(['AC', 'Refrigerator', 'TV', 'Fan', 'Water Heater', 'Washing Machine', 'Microwave', 'Laptop', 'Desktop', 'Iron', 'Router', 'Lights'])
    .withMessage('Invalid appliance name'),
  body('appliances.*.quantity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer'),
  body('appliances.*.avgHoursPerDay')
    .optional()
    .isFloat({ min: 0, max: 24 })
    .withMessage('Hours per day must be between 0 and 24'),
  body('hourlyData')
    .optional()
    .isArray()
    .withMessage('Hourly data must be an array'),
  body('hourlyData.*.hour')
    .optional()
    .isInt({ min: 0, max: 23 })
    .withMessage('Hour must be between 0 and 23'),
  body('hourlyData.*.consumption')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Consumption must be a positive number')
];

// Routes
router.post('/', protect, billValidation, uploadBill);
router.get('/', protect, getBills);
router.get('/stats', protect, getBillStats);
router.get('/:id', protect, getBillById);
router.delete('/:id', protect, deleteBill);

module.exports = router;