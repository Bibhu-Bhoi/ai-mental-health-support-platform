from app.core.emotion_classifier import classify_emotion

def test_classify_emotion_basic():
    emotion, probs = classify_emotion("I feel very sad and hopeless")
    assert emotion in {"sadness", "anxiety", "neutral"}
    assert isinstance(probs, dict)
