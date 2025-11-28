const express = require('express');
const {
  calculateFootprint,
  getFootprint,
  getHistory,
  getTips,
  getComparison
} = require('../controllers/carbonController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All carbon routes require authentication
router.use(protect);

// Routes
router.post('/calculate', calculateFootprint);
router.get('/', getFootprint);
router.get('/history', getHistory);
router.get('/tips', getTips);
router.get('/compare', getComparison);

module.exports = router;