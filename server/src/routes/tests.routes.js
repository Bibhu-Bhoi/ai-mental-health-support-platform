const express = require('express');
const router = express.Router();
const testsController = require('../controllers/tests.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');

router.post('/phq9', authMiddleware, testsController.submitPHQ9);
router.post('/gad7', authMiddleware, testsController.submitGAD7);
router.get('/history', authMiddleware, testsController.getHistory);

module.exports = router;
