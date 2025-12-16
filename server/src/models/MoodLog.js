const mongoose = require('mongoose');

const MoodLogSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        date: { type: Date, required: true },
        dailyMoodScore: { type: Number, default: 0 },
        dominantEmotion: { type: String }
    },
    { timestamps: true }
);

const MoodLog = mongoose.model('MoodLog', MoodLogSchema);
module.exports = MoodLog;
