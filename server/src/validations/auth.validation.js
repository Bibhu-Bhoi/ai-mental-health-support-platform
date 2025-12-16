const { AppError } = require('../utils/constants');

exports.validateRegister = (req) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        throw new AppError('Name, email and password are required', 400);
    }
};

exports.validateLogin = (req) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new AppError('Email and password are required', 400);
    }
};
