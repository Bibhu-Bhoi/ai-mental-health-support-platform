const chatService = require('../services/chat.service');
const { sendSuccess, sendError } = require('../utils/response');

exports.sendMessage = async (req, res) => {
    try {
        const result = await chatService.processMessage(req.user, req.body.text);
        return sendSuccess(res, result);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.getHistory = async (req, res) => {
    try {
        const history = await chatService.getHistory(req.user);
        return sendSuccess(res, history);
    } catch (err) {
        return sendError(res, err);
    }
};
