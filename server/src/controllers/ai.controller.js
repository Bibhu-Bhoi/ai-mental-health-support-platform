const axios = require('axios');
const { sendSuccess, sendError } = require('../utils/response');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:5000';

exports.chat = async (req, res) => {
    try {
        const { message, history } = req.body;

        const response = await axios.post(`${AI_SERVICE_URL}/api/v1/chat`, {
            message,
            history
        });

        return sendSuccess(res, response.data);
    } catch (err) {
        console.error("AI Service Error:", err.message);
        return sendError(res, { message: "Failed to communicate with AI service" });
    }
};
