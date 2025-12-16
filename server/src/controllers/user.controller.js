const userService = require('../services/user.service');
const { sendSuccess, sendError } = require('../utils/response');

exports.getMe = async (req, res) => {
    try {
        const user = await userService.getById(req.user.id);
        return sendSuccess(res, user);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.listUsers = async (req, res) => {
    try {
        const users = await userService.listUsers();
        return sendSuccess(res, users);
    } catch (err) {
        return sendError(res, err);
    }
};
