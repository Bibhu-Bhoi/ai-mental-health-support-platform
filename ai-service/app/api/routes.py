from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()

class TextRequest(BaseModel):
    text: str

class EmotionScore(BaseModel):
    label: str
    score: float

class PredictionResponse(BaseModel):
    emotions: List[EmotionScore]
    dominant_emotion: str

@router.post("/predict-emotion", response_model=PredictionResponse)
async def predict_emotion(request: TextRequest):
    from app.main import emotion_classifier
    
    if not emotion_classifier:
        raise HTTPException(status_code=503, detail="Model not loaded yet")
    
    try:
        # Get predictions
        results = emotion_classifier(request.text)
        # results is a list of lists (for batch processing), we only sent one text
        scores = results[0]
        
        # Sort by score desc
        sorted_scores = sorted(scores, key=lambda x: x['score'], reverse=True)
        
        dominant = sorted_scores[0]['label']
        
        return {
            "emotions": sorted_scores,
            "dominant_emotion": dominant
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
