// Simple hook for future validation logic
// Currently not actively used; you can extend later.

exports.validateRequest = (validatorFn) => (req, res, next) => {
    try {
        if (validatorFn) validatorFn(req);
        next();
    } catch (err) {
        next(err);
    }
};
