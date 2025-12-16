const analyticsService = require('../services/analytics.service');
const { sendSuccess, sendError } = require('../utils/response');

exports.getMoodAnalytics = async (req, res) => {
    try {
        const data = await analyticsService.getMoodAnalytics(req.user);
        return sendSuccess(res, data);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.getOverviewStats = async (req, res) => {
    try {
        const data = await analyticsService.getOverviewStats(req.user);
        return sendSuccess(res, data);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.getDashboardStats = async (req, res) => {
    try {
        // Reuse getOverviewStats or a new service method that combines mood + overview
        // Client expects moodTrend, currentMood, journalEntries, lastTestScore, appointmentStatus
        const data = await analyticsService.getDashboardAnalytics(req.user);
        return sendSuccess(res, data);
    } catch (err) {
        return sendError(res, err);
    }
};
