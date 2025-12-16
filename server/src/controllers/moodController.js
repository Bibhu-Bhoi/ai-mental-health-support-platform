const MoodLog = require('../models/MoodLog');
const { predictEmotion, calculateSentimentScore } = require('../services/aiService');

// @desc    Get mood history
// @route   GET /api/mood
// @access  Private
exports.getMoodHistory = async (req, res) => {
    try {
        const moods = await MoodLog.find({ user: req.user.id }).sort({ createdAt: 1 });
        res.status(200).json({ success: true, data: moods });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Log a mood manually (optional)
// @route   POST /api/mood
// @access  Private
exports.logMood = async (req, res) => {
    try {
        let { emotion, score, note } = req.body;

        // Auto-detect emotion from note if missing
        if (!emotion && note) {
            const aiResult = await predictEmotion(note);
            if (aiResult) {
                emotion = aiResult.dominant_emotion;
            }
        }

        if (!emotion) {
            return res.status(400).json({ success: false, error: 'Please provide an emotion or a note to analyze' });
        }

        // Auto-calculate score if missing
        if (score === undefined || score === null) {
            score = calculateSentimentScore(emotion);
        }

        const mood = await MoodLog.create({
            user: req.user.id,
            emotion,
            score,
            note,
        });

        res.status(201).json({ success: true, data: mood });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
