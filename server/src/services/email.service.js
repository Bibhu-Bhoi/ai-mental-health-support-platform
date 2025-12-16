const nodemailer = require('nodemailer');
const { env } = require('../config/env');
const { logger } = require('../config/logger');

const transporter = nodemailer.createTransport({
    host: env.MAIL_HOST || 'smtp.gmail.com',
    port: env.MAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: env.MAIL_USER,
        pass: env.MAIL_PASS,
    },
});

exports.sendOTP = async (to, otp) => {
    try {
        const info = await transporter.sendMail({
            from: `"MindCare Support" <${env.MAIL_USER}>`,
            to,
            subject: "Your Password Reset OTP",
            text: `Your OTP for password reset is: ${otp}. It is valid for 10 minutes.`,
            html: `<b>Your OTP for password reset is: ${otp}</b><br>It is valid for 10 minutes.`,
        });
        logger.info(`OTP sent to ${to}: ${info.messageId}`);
        return true;
    } catch (error) {
        console.error("DETAILED EMAIL ERROR:", error);
        logger.error('Error sending email', error);
        return false;
    }
};
