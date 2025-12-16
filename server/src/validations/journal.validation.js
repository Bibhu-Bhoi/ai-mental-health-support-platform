const { AppError } = require('../utils/constants');

exports.validateCreateEntry = (req) => {
    const { text } = req.body;
    if (!text || !text.trim()) {
        throw new AppError('Journal text is required', 400);
    }
};
