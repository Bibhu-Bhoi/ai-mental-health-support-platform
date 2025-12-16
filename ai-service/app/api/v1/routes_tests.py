from fastapi import APIRouter
from app.models.tests import ScoreTestRequest, ScoreTestResponse
from app.core.tests_scoring import phq9_severity, gad7_severity, risk_from_test

router = APIRouter(prefix="/score-test", tags=["tests"])

@router.post("", response_model=ScoreTestResponse)
async def score_test(payload: ScoreTestRequest):
    test_type = payload.testType
    score = payload.score

    if test_type == "PHQ-9":
        severity = phq9_severity(score)
    else:
        severity = gad7_severity(score)

    risk_score = risk_from_test(test_type, score)

    return ScoreTestResponse(
        testType=test_type,
        score=score,
        severity=severity,
        riskScore=risk_score
    )
