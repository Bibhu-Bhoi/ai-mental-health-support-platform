from pydantic import BaseModel, Field
from typing import List

class AnalyzeJournalRequest(BaseModel):
    text: str = Field(..., min_length=1, description="Full journal entry")

class AnalyzeJournalResponse(BaseModel):
    sentiment: str
    sentimentScore: float
    cognitiveFlags: List[str]
    riskScore: float
