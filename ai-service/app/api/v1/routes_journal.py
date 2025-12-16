from fastapi import APIRouter
from app.models.journal import AnalyzeJournalRequest, AnalyzeJournalResponse
from app.core.sentiment_analyzer import analyze_sentiment
from app.core.risk_detector import detect_risk
from app.core.text_preprocessor import normalize_text

router = APIRouter(prefix="/analyze-journal", tags=["journal"])

NEGATIVE_THOUGHT_PATTERNS = {
    "all or nothing": ["always", "never"],
    "self blame": ["my fault", "it is all my fault", "i am the problem"],
    "catastrophizing": ["ruined", "disaster", "nothing will work"],
}

@router.post("", response_model=AnalyzeJournalResponse)
async def analyze_journal(payload: AnalyzeJournalRequest):
    text = payload.text

    sentiment, sentiment_score = analyze_sentiment(text)
    risk_score, _ = detect_risk(text)

    norm = normalize_text(text).lower()
    flags = []
    for label, phrases in NEGATIVE_THOUGHT_PATTERNS.items():
        if any(p in norm for p in phrases):
            flags.append(label)

    return AnalyzeJournalResponse(
        sentiment=sentiment,
        sentimentScore=sentiment_score,
        cognitiveFlags=flags,
        riskScore=risk_score
    )
