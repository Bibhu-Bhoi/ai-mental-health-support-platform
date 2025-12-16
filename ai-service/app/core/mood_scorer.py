from typing import Dict

def compute_mood_score(emotion_probs: Dict[str, float], sentiment_score: float) -> int:
    joy = emotion_probs.get("joy", 0.0)
    sadness = emotion_probs.get("sadness", 0.0)
    anxiety = emotion_probs.get("anxiety", 0.0)
    anger = emotion_probs.get("anger", 0.0)

    base = 50.0 + (joy - sadness - anxiety - anger) * 30.0 + sentiment_score * 20.0
    base = max(0.0, min(100.0, base))
    return int(round(base))
