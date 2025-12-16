const User = require('../models/User');
const { AppError } = require('../utils/constants');

exports.getById = async (id) => {
    const user = await User.findById(id).select('-passwordHash');
    if (!user) throw new AppError('User not found', 404);
    return user;
};

exports.listUsers = async () => {
    return User.find().select('-passwordHash').lean();
};
