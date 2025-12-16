const TestResult = require('../models/TestResult');
const RiskAlert = require('../models/RiskAlert');
const aiClient = require('../integrations/aiClient');
const { AppError } = require('../utils/constants');

const sumAnswers = (answers) =>
    (answers || []).reduce((sum, v) => sum + (Number(v) || 0), 0);

const phqSeverity = (score) => {
    if (score <= 4) return 'minimal';
    if (score <= 9) return 'mild';
    if (score <= 14) return 'moderate';
    if (score <= 19) return 'moderately severe';
    return 'severe';
};

const gadSeverity = (score) => {
    if (score <= 4) return 'minimal';
    if (score <= 9) return 'mild';
    if (score <= 14) return 'moderate';
    return 'severe';
};

exports.submitPHQ9 = async (user, answers) => {
    if (!Array.isArray(answers) || answers.length !== 9) {
        throw new AppError('PHQ-9 requires 9 answers', 400);
    }

    const score = sumAnswers(answers);
    const severity = phqSeverity(score);

    const result = await TestResult.create({
        user: user.id,
        testType: 'PHQ-9',
        score,
        severity,
        rawAnswers: answers
    });

    const riskFromAI = await aiClient.scoreTest('PHQ-9', score);
    if ((riskFromAI.riskScore || 0) >= 0.8) {
        await RiskAlert.create({
            user: user.id,
            source: 'test',
            riskLevel: 'high'
        });
    }

    return { score: result.score, severity: result.severity };
};

exports.submitGAD7 = async (user, answers) => {
    if (!Array.isArray(answers) || answers.length !== 7) {
        throw new AppError('GAD-7 requires 7 answers', 400);
    }

    const score = sumAnswers(answers);
    const severity = gadSeverity(score);

    const result = await TestResult.create({
        user: user.id,
        testType: 'GAD-7',
        score,
        severity,
        rawAnswers: answers
    });

    const riskFromAI = await aiClient.scoreTest('GAD-7', score);
    if ((riskFromAI.riskScore || 0) >= 0.8) {
        await RiskAlert.create({
            user: user.id,
            source: 'test',
            riskLevel: 'high'
        });
    }

    return { score: result.score, severity: result.severity };
};

exports.getHistory = async (user) => {
    return TestResult.find({ user: user.id }).sort({ createdAt: -1 }).lean();
};
