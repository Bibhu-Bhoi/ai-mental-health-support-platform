const mongoose = require('mongoose');

const TestResultSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        testType: { type: String, enum: ['PHQ-9', 'GAD-7'], required: true },
        score: { type: Number, required: true },
        severity: { type: String },
        rawAnswers: [{ type: Number }]
    },
    { timestamps: true }
);

const TestResult = mongoose.model('TestResult', TestResultSchema);
module.exports = TestResult;
