const adminService = require('../services/admin.service');
const analyticsService = require('../services/analytics.service'); // Keep for stats
const { sendSuccess, sendError } = require('../utils/response');

exports.getStats = async (req, res) => {
    try {
        const stats = await analyticsService.getOverviewStats(req.user);
        return sendSuccess(res, stats);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await adminService.getAllUsers();
        return sendSuccess(res, users);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.getContent = async (req, res) => {
    try {
        const content = await adminService.getAllContent();
        return sendSuccess(res, content);
    } catch (err) {
        return sendError(res, err);
    }
};
