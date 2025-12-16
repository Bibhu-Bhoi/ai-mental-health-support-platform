const User = require('../models/User');
const ContentResource = require('../models/ContentResource');

exports.getAllUsers = async () => {
    return User.find({}, '-password').sort({ createdAt: -1 });
};

exports.getAllContent = async () => {
    return ContentResource.find({}).sort({ createdAt: -1 });
};
