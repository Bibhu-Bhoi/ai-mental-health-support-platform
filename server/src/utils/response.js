exports.sendSuccess = (res, data, statusCode = 200) => {
    res.status(statusCode).json({
        success: true,
        data
    });
};

exports.sendError = (res, err, fallbackStatus = 500) => {
    const status = err.statusCode || fallbackStatus || 500;
    res.status(status).json({
        success: false,
        message: err.message || 'Unknown error'
    });
};
