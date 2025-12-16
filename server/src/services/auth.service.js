const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const User = require('../models/User');
const { generateToken } = require('../utils/jwt');
const { AppError } = require('../utils/constants');
const emailService = require('./email.service');

exports.register = async (payload) => {
    const { name, email, password, role } = payload;

    const existing = await User.findOne({ email });
    if (existing) {
        throw new AppError('Email already registered', 400);
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        passwordHash,
        role: role || 'student'
    });

    const token = generateToken({ id: user._id, role: user.role });

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token
    };
};

exports.login = async (payload) => {
    const { email, password } = payload;

    const user = await User.findOne({ email });
    if (!user) {
        throw new AppError('Invalid email or password', 401);
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
        throw new AppError('Invalid email or password', 401);
    }

    const token = generateToken({ id: user._id, role: user.role });

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token
    };
};

exports.forgotPassword = async (email) => {
    const user = await User.findOne({ email });
    if (!user) {
        return; // Silent fail
    }

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes

    user.resetPasswordOtp = otp;
    user.resetPasswordExpires = expires;
    await user.save();

    const sent = await emailService.sendOTP(email, otp);
    if (!sent) {
        throw new AppError('Failed to send OTP email. Please check server logs/configuration.', 500);
    }
};

exports.verifyOTP = async (email, otp) => {
    const user = await User.findOne({
        email,
        resetPasswordOtp: otp,
        resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
        throw new AppError('Invalid or expired OTP', 400);
    }
    return true;
};

exports.resetPassword = async (email, otp, newPassword) => {
    const user = await User.findOne({
        email,
        resetPasswordOtp: otp,
        resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
        throw new AppError('Invalid or expired OTP', 400);
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);

    user.passwordHash = passwordHash;
    user.resetPasswordOtp = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return { message: 'Password reset successfully' };
};
