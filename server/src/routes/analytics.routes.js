const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');

router.get('/mood', authMiddleware, analyticsController.getMoodAnalytics);
router.get('/student', authMiddleware, analyticsController.getOverviewStats);
router.get('/dashboard', authMiddleware, analyticsController.getDashboardStats); // New controller method needed or alias

module.exports = router;
