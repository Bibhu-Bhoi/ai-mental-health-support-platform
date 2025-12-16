from typing import Tuple, Dict
import os
import joblib
from .text_preprocessor import normalize_text

MODEL_PATH = "models_store/emotion_model/emotion_clf.joblib"

emotion_model = None
if os.path.exists(MODEL_PATH):
    try:
        emotion_model = joblib.load(MODEL_PATH)
    except Exception as e:
        print(f"Failed to load emotion model: {e}")

def classify_emotion(text: str) -> Tuple[str, Dict[str, float]]:
    if not emotion_model:
        # Fallback to a safe default if model missing
        return "neutral", {"neutral": 1.0}

    # Model pipeline handles vectorization
    dominant_emotion = emotion_model.predict([text])[0]
    probs = emotion_model.predict_proba([text])[0]
    classes = emotion_model.classes_

    scores = {cls: float(prob) for cls, prob in zip(classes, probs)}
    
    return dominant_emotion, scores
