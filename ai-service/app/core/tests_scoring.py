from typing import Literal

def phq9_severity(score: int) -> str:
    if score <= 4:
        return "minimal"
    if score <= 9:
        return "mild"
    if score <= 14:
        return "moderate"
    if score <= 19:
        return "moderately severe"
    return "severe"

def gad7_severity(score: int) -> str:
    if score <= 4:
        return "minimal"
    if score <= 9:
        return "mild"
    if score <= 14:
        return "moderate"
    return "severe"

def risk_from_test(test_type: Literal["PHQ-9", "GAD-7"], score: int) -> float:
    if test_type == "PHQ-9":
        if score >= 20:
            return 0.9
        if score >= 15:
            return 0.75
        if score >= 10:
            return 0.5
        return 0.2
    if test_type == "GAD-7":
        if score >= 15:
            return 0.8
        if score >= 10:
            return 0.6
        return 0.2
    return 0.2
