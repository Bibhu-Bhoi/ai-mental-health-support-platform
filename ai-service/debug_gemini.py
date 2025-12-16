
import sys
import os

# Add parent dir to path so we can import app
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.core.chat_engine import chat_engine

print("-" * 50)
print("Testing Gemini Chat Engine...")
try:
    # Use an input that is unlikely to trigger keyword fallback
    response = chat_engine.get_response("Explain quantum physics briefly.")
    print(f"Response: {response}")
except Exception as e:
    print(f"CRITICAL ERROR MAIN: {e}")
print("-" * 50)
