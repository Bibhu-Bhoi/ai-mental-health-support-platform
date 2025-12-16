const ChatMessage = require('../models/ChatMessage');
const MoodLog = require('../models/MoodLog');
const RiskAlert = require('../models/RiskAlert');
const aiClient = require('../integrations/aiClient');
const { AppError } = require('../utils/constants');

exports.processMessage = async (user, text) => {
    if (!text || !text.trim()) {
        throw new AppError('Message text is required', 400);
    }

    const userMsg = await ChatMessage.create({
        user: user.id,
        sender: 'user',
        text
    });

    // AI analysis (dummy safe fallback)
    const analysis = await aiClient.analyzeText(text);

    const botText =
        analysis && analysis.reply
            ? analysis.reply
            : 'I hear you. Thank you for sharing that. How does it make you feel right now?';

    const botMsg = await ChatMessage.create({
        user: user.id,
        sender: 'bot',
        text: botText,
        emotion: analysis.emotion,
        riskScore: analysis.riskScore || 0
    });

    // Update mood log (very simple version)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let moodLog = await MoodLog.findOne({
        user: user.id,
        date: today
    });

    const moodScore = analysis.moodScore || 50;
    const dominantEmotion = analysis.emotion || 'neutral';

    if (!moodLog) {
        moodLog = await MoodLog.create({
            user: user.id,
            date: today,
            dailyMoodScore: moodScore,
            dominantEmotion
        });
    } else {
        moodLog.dailyMoodScore = Math.round(
            (moodLog.dailyMoodScore + moodScore) / 2
        );
        moodLog.dominantEmotion = dominantEmotion;
        await moodLog.save();
    }

    // Risk alert
    if ((analysis.riskScore || 0) >= 0.8) {
        await RiskAlert.create({
            user: user.id,
            source: 'chat',
            riskLevel: 'high'
        });
    }

    return {
        id: botMsg._id,
        text: botMsg.text,
        sender: 'bot',
        emotion: botMsg.emotion,
        riskScore: botMsg.riskScore
    };
};

exports.getHistory = async (user) => {
    const messages = await ChatMessage.find({ user: user.id })
        .sort({ createdAt: 1 })
        .lean();

    return messages.map((m) => ({
        id: m._id,
        text: m.text,
        sender: m.sender,
        emotion: m.emotion,
        createdAt: m.createdAt
    }));
};
