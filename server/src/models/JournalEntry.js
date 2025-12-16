const mongoose = require('mongoose');

const JournalEntrySchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        title: { type: String, default: 'Untitled Entry' },
        content: { type: String, required: true },
        mood: { type: String, default: 'neutral' },
        sentiment: { type: String },
        sentimentScore: { type: Number },
        cognitiveFlags: [{ type: String }]
    },
    { timestamps: true }
);

const JournalEntry = mongoose.model('JournalEntry', JournalEntrySchema);
module.exports = JournalEntry;
