const moodService = require('../services/mood.service');
const { sendSuccess, sendError } = require('../utils/response');

exports.getTodayMood = async (req, res) => {
    try {
        const mood = await moodService.getTodayMood(req.user);
        return sendSuccess(res, mood);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.getMoodHistory = async (req, res) => {
    try {
        const history = await moodService.getMoodHistory(req.user);
        return sendSuccess(res, history);
    } catch (err) {
        return sendError(res, err);
    }
};
