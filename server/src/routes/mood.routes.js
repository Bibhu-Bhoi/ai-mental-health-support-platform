const express = require('express');
const router = express.Router();
const moodController = require('../controllers/mood.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');

router.get('/today', authMiddleware, moodController.getTodayMood);
router.get('/history', authMiddleware, moodController.getMoodHistory);

module.exports = router;
