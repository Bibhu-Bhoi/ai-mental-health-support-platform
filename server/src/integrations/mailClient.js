const { env } = require('../config/env');
const { logger } = require('../config/logger');

// Placeholder implementation.
// Integrate nodemailer or any email service as needed.
exports.sendPasswordResetEmail = async (email, token) => {
    logger.info(
        `Pretend sending password reset email to ${email} with token ${token}. MAIL_HOST=${env.MAIL_HOST}`
    );
};
