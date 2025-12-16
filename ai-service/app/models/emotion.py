from pydantic import BaseModel, Field
from typing import Dict

class AnalyzeTextRequest(BaseModel):
  text: str = Field(..., min_length=1, description="User message text")

class AnalyzeTextResponse(BaseModel):
  reply: str
  emotion: str
  emotion_probs: Dict[str, float]
  moodScore: int
  riskScore: float
