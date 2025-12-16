const axios = require('axios');
const { env } = require('../config/env');
const { logger } = require('../config/logger');

const client = axios.create({
    baseURL: env.AI_SERVICE_URL,
    timeout: 5000
});

exports.analyzeText = async (text) => {
    try {
        const res = await client.post('/api/v1/analyze-text', { text });
        return res.data;
    } catch (err) {
        logger.error('AI analyzeText failed, using fallback', err.message);
        return {
            reply:
                'Thank you for sharing. I may not fully understand, but I am here to listen.',
            emotion: 'neutral',
            moodScore: 50,
            riskScore: 0
        };
    }
};

exports.analyzeJournal = async (text) => {
    try {
        const res = await client.post('/api/v1/analyze-journal', { text });
        return res.data;
    } catch (err) {
        logger.error('AI analyzeJournal failed, using fallback', err.message);
        return {
            sentiment: 'neutral',
            sentimentScore: 0,
            cognitiveFlags: [],
            riskScore: 0
        };
    }
};

exports.scoreTest = async (testType, score) => {
    try {
        const res = await client.post('/api/v1/score-test', { testType, score });
        return res.data;
    } catch (err) {
        logger.error('AI scoreTest failed, using fallback', err.message);
        return {
            riskScore: score >= 20 ? 0.8 : 0.2
        };
    }
};
