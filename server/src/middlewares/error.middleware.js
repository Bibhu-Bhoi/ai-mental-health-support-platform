const { AppError } = require('../utils/constants');
const { logger } = require('../config/logger');

exports.errorHandler = (err, req, res, next) => {
    const isKnown = err instanceof AppError;
    const status = isKnown ? err.statusCode : 500;
    const message = isKnown ? err.message : 'Internal Server Error';

    if (!isKnown) {
        logger.error('Unexpected error:', err);
    }

    res.status(status).json({
        success: false,
        message
    });
};
