const { env } = require('../config/env');
const { logger } = require('../config/logger');

// Placeholder for future SMS integration
exports.sendSMS = async (phoneNumber, message) => {
    logger.info(
        `Pretend sending SMS to ${phoneNumber}: ${message}. API_KEY=${env.SMS_API_KEY}`
    );
};
