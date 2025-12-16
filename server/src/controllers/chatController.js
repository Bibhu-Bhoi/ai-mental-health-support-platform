const { predictEmotion, detectRisk } = require('../services/aiService');
const MoodLog = require('../models/MoodLog');
const ChatMessage = require('../models/ChatMessage');
const Alert = require('../models/Alert');

// @desc    Process chat message
// @route   POST /api/chat
// @access  Private
exports.sendMessage = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ success: false, error: 'Please provide text' });
        }

        // 1. Save User Message
        const userMsg = await ChatMessage.create({
            user: req.user.id,
            sender: 'user',
            text: text,
        });

        // 2. Risk Detection
        const risk = detectRisk(text);
        if (risk.detected) {
            await Alert.create({
                user: req.user.id,
                severity: 'high', // Could be dynamic based on keywords
                context: `Chat Risk: ${risk.reason}`
            });
            console.log(`RISK DETECTED in Chat for user ${req.user.id}: ${risk.reason}`);
        }

        // 3. Get Emotion Prediction
        let emotionData;
        try {
            emotionData = await predictEmotion(text);
        } catch (err) {
            console.error('AI Service unavailable', err);
            emotionData = { dominant_emotion: 'neutral', emotions: [] };
        }

        // 4. Construct Bot Response (Rule-based for now)
        let botResponse = "I'm here to listen. Tell me more.";
        const emotion = emotionData ? emotionData.dominant_emotion : 'neutral';

        if (emotion === 'joy') botResponse = "I'm glad to hear that! What's making you feel good?";
        else if (emotion === 'sadness') botResponse = "I'm sorry you're feeling down. I'm here for you.";
        else if (emotion === 'anger') botResponse = "It sounds like you're frustrated. Take a deep breath.";
        else if (emotion === 'fear') botResponse = "It's okay to be scared. You are safe here.";
        else if (emotion === 'surprise') botResponse = "That sounds unexpected!";

        // 5. Save Bot Message
        const botMsg = await ChatMessage.create({
            user: req.user.id,
            sender: 'bot',
            text: botResponse,
            emotion: emotionData,
            riskScore: risk.detected ? 1 : 0 // Simple binary risk for now
        });

        // 6. Save Mood Log (Optional, if meaningful)
        if (emotion !== 'neutral') {
            const scoreObj = emotionData && emotionData.emotions ? emotionData.emotions.find(e => e.label === emotion) : null;
            const score = scoreObj ? scoreObj.score : 0.5;

            await MoodLog.create({
                user: req.user.id,
                emotion: emotion,
                score: score,
                note: text.substring(0, 100)
            });
        }

        res.status(200).json({
            success: true,
            data: {
                user_message: text,
                bot_response: botResponse,
                emotion: emotionData,
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Get chat history
// @route   GET /api/chat
// @access  Private
exports.getChatHistory = async (req, res) => {
    try {
        const messages = await ChatMessage.find({ user: req.user.id }).sort({ createdAt: 1 });
        res.status(200).json({ success: true, data: messages });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
