const Alert = require('../models/Alert');

// @desc    Get all alerts (Admin/Counselor only - simplified for now)
// @route   GET /api/alerts
// @access  Private
exports.getAlerts = async (req, res) => {
    try {
        // In a real app, check for role === 'counselor' or 'admin'
        const alerts = await Alert.find().populate('user', 'name email').sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: alerts });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
