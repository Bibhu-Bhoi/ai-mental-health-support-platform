import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="ai-service/.env")
api_key = os.getenv("GEMINI_API_KEY")
genai.configure(api_key=api_key)

import sys
sys.stdout.reconfigure(encoding='utf-8')

CANDIDATES = [
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-pro",
    "gemini-1.0-pro",
    "gemini-1.5-flash-latest",
    "gemini-1.5-flash-001",
    "gemini-1.5-flash-002",
    "gemini-1.5-pro-latest",
    "gemini-1.5-pro-001",
    "gemini-1.5-pro-002",
    "gemini-1.0-pro-latest",
    "gemini-1.0-pro-001",
    "models/gemini-1.5-flash",
    "models/gemini-pro",
    "models/gemini-1.0-pro"
]

print(f"Testing Key: {api_key[:5]}...")

for model_name in CANDIDATES:
    print(f"Trying: {model_name.ljust(30)}", end="")
    try:
        model = genai.GenerativeModel(model_name)
        response = model.generate_content("Hi")
        print(f"SUCCESS! Response: {response.text[:20]}...")
    except Exception as e:
        error_str = str(e).split('\n')[0]
        print(f"FAILED. {error_str[:50]}...")
