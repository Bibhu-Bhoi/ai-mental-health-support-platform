const RiskAlert = require('../models/RiskAlert');
const { AppError } = require('../utils/constants');

exports.listAlerts = async () => {
    return RiskAlert.find()
        .populate('user', 'name email department year')
        .sort({ createdAt: -1 })
        .lean()
        .then((alerts) =>
            alerts.map((a) => ({
                _id: a._id,
                studentName: a.user?.name || 'Anonymous',
                riskLevel: a.riskLevel,
                source: a.source,
                status: a.status,
                createdAt: a.createdAt
            }))
        );
};

exports.updateAlertStatus = async (id, status) => {
    if (!['pending', 'reviewed', 'resolved'].includes(status)) {
        throw new AppError('Invalid status', 400);
    }

    const alert = await RiskAlert.findById(id);
    if (!alert) throw new AppError('Alert not found', 404);

    alert.status = status;
    await alert.save();
    return alert;
};
