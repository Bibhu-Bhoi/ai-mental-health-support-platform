const JournalEntry = require('../models/JournalEntry');
const RiskAlert = require('../models/RiskAlert');
const aiClient = require('../integrations/aiClient');
const { AppError } = require('../utils/constants');

exports.getEntries = async (user) => {
    return JournalEntry.find({ user: user.id }).sort({ createdAt: -1 }).lean();
};

exports.createEntry = async (user, data) => {
    const { title, content, mood } = data;

    if (!content || !content.trim()) {
        throw new AppError('Journal content is required', 400);
    }

    // AI Analysis (fallback if AI fails, proceed with entry creation)
    let analysis = { sentiment: 'neutral', sentimentScore: 0, cognitiveFlags: [] };
    try {
        analysis = await aiClient.analyzeJournal(content);
    } catch (err) {
        console.error("AI Analysis failed", err);
    }

    const entry = await JournalEntry.create({
        user: user.id,
        title: title || 'Untitled Entry',
        content,
        mood: mood || 'neutral',
        sentiment: analysis.sentiment,
        sentimentScore: analysis.sentimentScore,
        cognitiveFlags: analysis.cognitiveFlags || []
    });

    if ((analysis.riskScore || 0) >= 0.8) {
        await RiskAlert.create({
            user: user.id,
            source: 'journal',
            riskLevel: 'high'
        });
    }

    return entry;
};

exports.updateEntry = async (user, id, data) => {
    const entry = await JournalEntry.findOne({ _id: id, user: user.id });
    if (!entry) throw new AppError('Journal entry not found', 404);

    if (data.title) entry.title = data.title;
    if (data.content) entry.content = data.content;
    if (data.mood) entry.mood = data.mood;

    // Re-analyze if content changed? Optional. Skip for now to keep simple.

    await entry.save();
    return entry;
};

exports.deleteEntry = async (user, id) => {
    const entry = await JournalEntry.findOneAndDelete({ _id: id, user: user.id });
    if (!entry) throw new AppError('Journal entry not found', 404);
    return { message: 'Entry deleted successfully' };
};
