const { AppError } = require('../utils/constants');

exports.validateSendMessage = (req) => {
    const { text } = req.body;
    if (!text || !text.trim()) {
        throw new AppError('Message text is required', 400);
    }
};
