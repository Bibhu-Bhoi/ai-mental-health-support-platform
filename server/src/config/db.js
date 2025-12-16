const mongoose = require('mongoose');
const { env } = require('./env');
const { logger } = require('./logger');

const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      dbName: 'ai_mental_health'
    });
    logger.info('Connected to MongoDB');
  } catch (err) {
    logger.error('MongoDB connection error', err);
    throw err;
  }
};

module.exports = { connectDB };
