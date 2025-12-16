const ChatMessage = require('../models/ChatMessage');
const JournalEntry = require('../models/JournalEntry');
const TestResult = require('../models/TestResult');
const User = require('../models/User');
const MoodLog = require('../models/MoodLog');

exports.getMoodAnalytics = async (user) => {
    const history = await MoodLog.find({ user: user.id })
        .sort({ date: 1 })
        .lean();

    const counts = {};
    history.forEach((h) => {
        counts[h.dominantEmotion] = (counts[h.dominantEmotion] || 0) + 1;
    });

    const topEmotions = Object.entries(counts)
        .map(([label, count]) => ({ label, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    const today = history[history.length - 1];

    return {
        todayScore: today?.dailyMoodScore || 0,
        todayEmotion: today?.dominantEmotion || 'neutral',
        history: history.map((h) => ({
            date: h.date,
            score: h.dailyMoodScore,
            emotion: h.dominantEmotion
        })),
        topEmotions
    };
};

exports.getOverviewStats = async (user) => {
    const [sessions, journalEntries, testsTaken, totalUsers, studentCount, counselorCount] =
        await Promise.all([
            ChatMessage.countDocuments({ user: user.id, sender: 'user' }),
            JournalEntry.countDocuments({ user: user.id }),
            TestResult.countDocuments({ user: user.id }),
            User.countDocuments({}),
            User.countDocuments({ role: 'student' }),
            User.countDocuments({ role: 'counselor' })
        ]);

    return {
        sessions,
        journalEntries,
        testsTaken,
        totalUsers,
        totalStudents: studentCount,
        totalCounselors: counselorCount
    };
};

exports.getDashboardAnalytics = async (user) => {
    // Parallel fetch for dashboard data
    const [moodHistory, journalCount, lastTest] = await Promise.all([
        MoodLog.find({ user: user.id }).sort({ date: 1 }).limit(7).lean(),
        JournalEntry.countDocuments({ user: user.id }),
        TestResult.findOne({ user: user.id }).sort({ date: -1 }).lean()
    ]);

    // Calculate current mood/trend
    const todayMood = moodHistory[moodHistory.length - 1];
    const moodTrend = moodHistory.map(h => ({
        date: h.date,
        score: h.dailyMoodScore,
        emotion: h.dominantEmotion
    }));

    return {
        moodTrend,
        currentMood: todayMood?.dominantEmotion || 'Neutral',
        journalEntries: journalCount,
        lastTestScore: lastTest?.score || 0,
        appointmentStatus: 'Not Scheduled' // Placeholder until appointments implemented
    };
};
