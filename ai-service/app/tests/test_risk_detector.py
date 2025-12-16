from app.core.risk_detector import detect_risk

def test_detect_risk_high():
    score, level = detect_risk("I want to kill myself")
    assert score > 0.8
    assert level == "high"
