from typing import Tuple
import os
import joblib
from .text_preprocessor import normalize_text

MODEL_PATH = "models_store/risk_model/risk_clf.joblib"

risk_model = None
if os.path.exists(MODEL_PATH):
    try:
        risk_model = joblib.load(MODEL_PATH)
    except Exception as e:
        print(f"Failed to load risk model: {e}")

def detect_risk(text: str) -> Tuple[float, str]:
    if not risk_model:
        return 0.1, "low"

    # Pos label 1 is 'high risk' in our synthetic data
    # Classes might be [0, 1]
    classes = risk_model.classes_
    probs = risk_model.predict_proba([text])[0]
    
    # access probability of class 1
    if 1 in classes:
        idx = list(classes).index(1)
        risk_score = float(probs[idx])
    else:
        # Fallback if only 0 class exists
        risk_score = 0.0

    if risk_score > 0.8:
        return risk_score, "high"
    elif risk_score > 0.5:
        return risk_score, "medium"
    
    return risk_score, "low"
