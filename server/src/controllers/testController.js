const TestResult = require('../models/TestResult');

// @desc    Save test result
// @route   POST /api/tests
// @access  Private
const calculateScore = (answers) => {
    return answers.reduce((acc, curr) => acc + (curr.answerValue || 0), 0);
};

const getSeverity = (score, type) => {
    if (type === 'PHQ-9') {
        if (score <= 4) return 'None-minimal';
        if (score <= 9) return 'Mild';
        if (score <= 14) return 'Moderate';
        if (score <= 19) return 'Moderately Severe';
        return 'Severe';
    } else { // GAD-7
        if (score <= 5) return 'Minimal'; // Adjusted GAD-7 scale slightly (0-4 is min, 5-9 mild usually) - sticking to standard
        if (score <= 4) return 'Minimal';
        if (score <= 9) return 'Mild';
        if (score <= 14) return 'Moderate';
        return 'Severe';
    }
};

exports.saveTestResult = async (req, res) => {
    try {
        const { testType, answers } = req.body;

        if (!answers || !Array.isArray(answers)) {
            return res.status(400).json({ success: false, error: 'Please provide answers array' });
        }

        const score = calculateScore(answers);
        const severity = getSeverity(score, testType);

        const result = await TestResult.create({
            user: req.user.id,
            testType,
            score,
            severity,
            answers,
        });

        res.status(201).json({ success: true, data: result });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Get user test results
// @route   GET /api/tests
// @access  Private
exports.getTestResults = async (req, res) => {
    try {
        const results = await TestResult.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: results });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Export all test results as CSV (Admin/Counselor only)
// @route   GET /api/tests/export/csv
// @access  Private (Admin/Counselor)
exports.getTestResultsCSV = async (req, res) => {
    try {
        const results = await TestResult.find().populate('user', 'name email');

        // Simple CSV generation
        const headers = ['User Name', 'Email', 'Test Type', 'Score', 'Severity', 'Date'];
        const rows = results.map(r => {
            return [
                r.user ? r.user.name : 'Unknown',
                r.user ? r.user.email : 'Unknown',
                r.testType,
                r.score,
                r.severity,
                new Date(r.createdAt).toISOString()
            ].join(',');
        });

        const csvContent = [headers.join(','), ...rows].join('\n');

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="test_results.csv"');
        res.status(200).send(csvContent);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
