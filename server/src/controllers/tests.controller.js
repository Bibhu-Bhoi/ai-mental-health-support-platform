const testsService = require('../services/tests.service');
const { sendSuccess, sendError } = require('../utils/response');

exports.submitPHQ9 = async (req, res) => {
    try {
        const result = await testsService.submitPHQ9(req.user, req.body.answers);
        return sendSuccess(res, result, 201);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.submitGAD7 = async (req, res) => {
    try {
        const result = await testsService.submitGAD7(req.user, req.body.answers);
        return sendSuccess(res, result, 201);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.getHistory = async (req, res) => {
    try {
        const list = await testsService.getHistory(req.user);
        return sendSuccess(res, list);
    } catch (err) {
        return sendError(res, err);
    }
};
