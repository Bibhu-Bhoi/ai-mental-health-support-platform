const { AppError } = require('../utils/constants');

exports.validatePHQ9 = (req) => {
    const { answers } = req.body;
    if (!Array.isArray(answers) || answers.length !== 9) {
        throw new AppError('PHQ-9 requires an array of 9 answers', 400);
    }
};

exports.validateGAD7 = (req) => {
    const { answers } = req.body;
    if (!Array.isArray(answers) || answers.length !== 7) {
        throw new AppError('GAD-7 requires an array of 7 answers', 400);
    }
};
