from typing import Tuple
from .text_preprocessor import normalize_text

POSITIVE_CLUES = {"hope", "grateful", "thankful", "better", "improving"}
NEGATIVE_CLUES = {
    "hate", "useless", "worthless", "alone", "empty",
    "fail", "failure", "tired", "exhausted", "overwhelmed"
}

def analyze_sentiment(text: str) -> Tuple[str, float]:
    text_norm = normalize_text(text).lower()
    tokens = set(text_norm.split())

    score = 0.0
    for token in tokens:
        if token in POSITIVE_CLUES:
            score += 1.0
        if token in NEGATIVE_CLUES:
            score -= 1.0

    if score > 0.5:
        sentiment = "positive"
    elif score < -0.5:
        sentiment = "negative"
    else:
        sentiment = "neutral"

    if score < -3:
        norm_score = -1.0
    elif score > 3:
        norm_score = 1.0
    else:
        norm_score = score / 3.0

    return sentiment, norm_score
