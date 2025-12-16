import time
import requests
import statistics

AI_SERVICE_URL = "http://localhost:5000/api/v1"

def profile_endpoint(name, url, payload, iterations=20):
    times = []
    print(f"\nProfiling {name} ({iterations} reqs)...")
    for i in range(iterations):
        start = time.time()
        try:
            res = requests.post(url, json=payload)
            res.raise_for_status()
        except Exception as e:
            print(f"Request failed: {e}")
            continue
        end = time.time()
        times.append((end - start) * 1000) # ms

    if not times:
        print("All requests failed.")
        return

    avg = statistics.mean(times)
    med = statistics.median(times)
    m_min = min(times)
    m_max = max(times)
    
    print(f"  Avg: {avg:.2f} ms")
    print(f"  Median: {med:.2f} ms")
    print(f"  Min/Max: {m_min:.2f} / {m_max:.2f} ms")

if __name__ == "__main__":
    print("Starting AI Service Profiling...")
    
    # Text Analysis
    profile_endpoint(
        "Analyze Text (Short)",
        f"{AI_SERVICE_URL}/analyze-text",
        {"text": "I am feeling happy today."}
    )
    
    profile_endpoint(
        "Analyze Text (Long)",
        f"{AI_SERVICE_URL}/analyze-text",
        {"text": "I am feeling overwhelmed with all the work I have to do. " * 10}
    )

    # Journal Analysis
    profile_endpoint(
        "Analyze Journal",
        f"{AI_SERVICE_URL}/analyze-journal",
        {"text": "Today was a hard day. I felt like giving up but I kept going."}
    )

    # Test Scoring
    profile_endpoint(
        "Score PHQ-9",
        f"{AI_SERVICE_URL}/score-test",
        {"testType": "PHQ-9", "score": 15}
    )
