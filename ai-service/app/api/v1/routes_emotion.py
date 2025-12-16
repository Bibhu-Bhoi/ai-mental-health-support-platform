from fastapi import APIRouter
from app.models.emotion import AnalyzeTextRequest, AnalyzeTextResponse
from app.core.emotion_classifier import classify_emotion
from app.core.sentiment_analyzer import analyze_sentiment
from app.core.risk_detector import detect_risk
from app.core.risk_detector import detect_risk
from app.core.mood_scorer import compute_mood_score
from app.core.chat_engine import chat_engine

router = APIRouter(prefix="/analyze-text", tags=["emotion"])

@router.post("", response_model=AnalyzeTextResponse)
async def analyze_text(payload: AnalyzeTextRequest):
    text = payload.text

    emotion, emotion_probs = classify_emotion(text)
    sentiment, sentiment_score = analyze_sentiment(text)
    risk_score, _ = detect_risk(text)
    mood_score = compute_mood_score(emotion_probs, sentiment_score)

    # Generate intelligent reply using Gemini
    try:
        # Enhance prompt with detected emotion context
        context_msg = f"{text} [Context: Detected Emotion={emotion}, Sentiment={sentiment}]"
        reply = chat_engine.get_response(context_msg)
    except Exception:
        # Fallback if engine fails completely
        reply = "I'm listening. Please feel free to share more."

    return AnalyzeTextResponse(
        reply=reply,
        emotion=emotion,
        emotion_probs=emotion_probs,
        moodScore=mood_score,
        riskScore=risk_score
    )
