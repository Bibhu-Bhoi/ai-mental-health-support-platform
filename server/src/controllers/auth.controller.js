const authService = require('../services/auth.service');
const { sendSuccess, sendError } = require('../utils/response');

exports.register = async (req, res) => {
    try {
        const result = await authService.register(req.body);
        return sendSuccess(res, result, 201);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.login = async (req, res) => {
    try {
        const result = await authService.login(req.body);
        return sendSuccess(res, result);
    } catch (err) {
        return sendError(res, err, 401);
    }
};

exports.forgotPassword = async (req, res) => {
    try {
        await authService.forgotPassword(req.body.email);
        return sendSuccess(res, { message: 'If account exists, OTP sent to email.' });
    } catch (err) {
        return sendError(res, err);
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const valid = await authService.verifyOTP(email, otp);
        return sendSuccess(res, { valid });
    } catch (err) {
        return sendError(res, err);
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        const result = await authService.resetPassword(email, otp, newPassword);
        return sendSuccess(res, result);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.getMe = async (req, res) => {
    try {
        // req.user is set by authMiddleware
        return sendSuccess(res, req.user);
    } catch (err) {
        return sendError(res, err);
    }
};
