const express = require('express');
const router = express.Router();

const {
  addFood,
  getTodayFood,
  getByDate,
  getDiary,
} = require('../controllers/foodController');

const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, addFood);
router.get('/today', authMiddleware, getTodayFood);
router.get('/date/:date', authMiddleware, getByDate);
router.get('/diary', authMiddleware, getDiary);

module.exports = router;