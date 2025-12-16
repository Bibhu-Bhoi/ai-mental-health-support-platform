from pydantic import BaseModel, Field
from typing import Literal

class ScoreTestRequest(BaseModel):
    testType: Literal["PHQ-9", "GAD-7"]
    score: int = Field(..., ge=0, le=30)

class ScoreTestResponse(BaseModel):
    testType: str
    score: int
    severity: str
    riskScore: float
