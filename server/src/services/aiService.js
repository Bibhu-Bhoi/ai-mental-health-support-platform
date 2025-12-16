const axios = require('axios');

const AI_SERVICE_URL = 'http://localhost:8000';

exports.predictEmotion = async (text) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/v1/predict-emotion`, {
      text: text,
    });
    return response.data;
  } catch (error) {
    console.error('Error connecting to AI Service:', error.message);
    return null; // Return null instead of throwing to allow fallback
  }
};

exports.calculateSentimentScore = (emotion) => {
  const positiveEmotions = ['joy', 'surprise', 'love', 'excitement', 'pride', 'gratitude'];
  const negativeEmotions = ['sadness', 'anger', 'fear', 'disgust', 'remorse', 'nervousness'];

  if (positiveEmotions.includes(emotion)) return 0.8;
  if (negativeEmotions.includes(emotion)) return 0.2;
  return 0.5; // neutral
};

exports.detectRisk = (text) => {
  const riskKeywords = ['suicide', 'kill myself', 'die', 'hurt myself', 'end it all', 'better off dead'];
  const lowerText = text.toLowerCase();

  for (const keyword of riskKeywords) {
    if (lowerText.includes(keyword)) {
      return { detected: true, reason: `Keyword found: ${keyword}` };
    }
  }
  return { detected: false };
};
