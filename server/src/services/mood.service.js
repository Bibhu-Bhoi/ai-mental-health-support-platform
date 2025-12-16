const MoodLog = require('../models/MoodLog');

exports.getTodayMood = async (user) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const mood = await MoodLog.findOne({ user: user.id, date: today }).lean();

    if (!mood) {
        return { todayScore: 0, todayEmotion: 'neutral' };
    }

    return {
        todayScore: mood.dailyMoodScore,
        todayEmotion: mood.dominantEmotion
    };
};

exports.getMoodHistory = async (user) => {
    const logs = await MoodLog.find({ user: user.id })
        .sort({ date: 1 })
        .lean();

    return logs.map((l) => ({
        date: l.date,
        score: l.dailyMoodScore,
        emotion: l.dominantEmotion
    }));
};
