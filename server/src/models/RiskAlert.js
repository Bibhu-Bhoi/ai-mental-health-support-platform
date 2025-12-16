const mongoose = require('mongoose');

const RiskAlertSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        source: { type: String, enum: ['chat', 'journal', 'test'], required: true },
        riskLevel: { type: String, enum: ['low', 'medium', 'high'], required: true },
        status: { type: String, enum: ['pending', 'reviewed', 'resolved'], default: 'pending' },
        counselor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        notes: { type: String }
    },
    { timestamps: true }
);

const RiskAlert = mongoose.model('RiskAlert', RiskAlertSchema);
module.exports = RiskAlert;
