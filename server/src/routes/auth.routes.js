const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/forgot-password/otp', authController.forgotPassword);
router.post('/forgot-password/verify', authController.verifyOTP);
router.post('/reset-password', authController.resetPassword);
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;
