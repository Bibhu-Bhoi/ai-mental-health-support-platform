const alertsService = require('../services/alerts.service');
const { sendSuccess, sendError } = require('../utils/response');

exports.listAlerts = async (req, res) => {
    try {
        const alerts = await alertsService.listAlerts();
        return sendSuccess(res, alerts);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.updateAlertStatus = async (req, res) => {
    try {
        const updated = await alertsService.updateAlertStatus(req.params.id, req.body.status);
        return sendSuccess(res, updated);
    } catch (err) {
        return sendError(res, err);
    }
};
