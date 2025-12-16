const JournalEntry = require('../models/JournalEntry');
const { predictEmotion, detectRisk, calculateSentimentScore } = require('../services/aiService');
const Alert = require('../models/Alert');

// @desc    Create journal entry
// @route   POST /api/journal
// @access  Private
exports.createEntry = async (req, res) => {
    try {
        const { title, content } = req.body;

        // 1. AI Analysis
        let emotion = 'neutral';
        let sentimentScore = 0;

        try {
            const aiResult = await predictEmotion(content);
            if (aiResult) {
                emotion = aiResult.dominant_emotion;
                sentimentScore = calculateSentimentScore(emotion);
            }
        } catch (err) {
            console.error("AI Service Error:", err.message);
        }

        // 2. Risk Detection
        const risk = detectRisk(content);
        if (risk.detected) {
            await Alert.create({
                user: req.user.id,
                severity: 'high',
                context: `Journal Risk: ${risk.reason} in entry "${title}"`
            });
            console.log(`RISK DETECTED for user ${req.user.id}: ${risk.reason}`);
        }

        // 3. Save Entry
        const entry = await JournalEntry.create({
            user: req.user.id,
            title,
            content,
            emotion,
            sentimentScore
        });

        res.status(201).json({ success: true, data: entry, riskWarning: risk.detected });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Get user journal entries
// @route   GET /api/journal
// @access  Private
exports.getEntries = async (req, res) => {
    try {
        const entries = await JournalEntry.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: entries });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
