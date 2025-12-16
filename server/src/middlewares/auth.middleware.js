const { verifyToken } = require('../utils/jwt');
const { AppError } = require('../utils/constants');

exports.authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7)
        : null;

    if (!token) {
        return next(new AppError('Unauthorized', 401));
    }

    try {
        const payload = verifyToken(token);
        req.user = { id: payload.id, role: payload.role };
        next();
    } catch (err) {
        next(new AppError('Invalid or expired token', 401));
    }
};
