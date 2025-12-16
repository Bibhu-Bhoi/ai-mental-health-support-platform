const dotenv = require('dotenv');
dotenv.config();

const env = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: process.env.PORT || 4000,
    MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/ai_mental_health',
    JWT_SECRET: process.env.JWT_SECRET || 'dev_secret',
    AI_SERVICE_URL: process.env.AI_SERVICE_URL || 'http://localhost:5000',
    CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
    MAIL_HOST: process.env.MAIL_HOST || '',
    MAIL_PORT: process.env.MAIL_PORT || '',
    MAIL_USER: process.env.MAIL_USER || '',
    MAIL_PASS: process.env.MAIL_PASS || '',
    SMS_API_KEY: process.env.SMS_API_KEY || ''
};

module.exports = { env };
