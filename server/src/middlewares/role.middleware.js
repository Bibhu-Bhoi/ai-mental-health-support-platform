const { AppError } = require('../utils/constants');

exports.roleMiddleware = (allowedRoles = []) => (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
        return next(new AppError('Forbidden', 403));
    }
    next();
};
