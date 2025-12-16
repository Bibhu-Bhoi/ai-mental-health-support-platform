const mongoose = require('mongoose');

const ChatMessageSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        sender: { type: String, enum: ['user', 'bot'], required: true },
        text: { type: String, required: true },
        emotion: { type: String },
        riskScore: { type: Number, default: 0 },
        sessionId: { type: String }
    },
    { timestamps: true }
);

const ChatMessage = mongoose.model('ChatMessage', ChatMessageSchema);
module.exports = ChatMessage;
