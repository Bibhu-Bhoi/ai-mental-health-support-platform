import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="ai-service/.env")
api_key = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=api_key)
# Try without prefix
model_name = "gemini-2.5-flash-native-audio-preview-12-2025"
print(f"Testing: {model_name}")

try:
    model = genai.GenerativeModel(model_name)
    chat = model.start_chat(history=[])
    response = chat.send_message("Hello")
    print(f"Success! Response: {response.text}")
except Exception as e:
    print(f"Failed with {model_name}: {e}")
    
    # Try WITH prefix
    model_name = "models/gemini-2.5-flash-native-audio-preview-12-2025"
    print(f"Testing: {model_name}")
    try:
        model = genai.GenerativeModel(model_name)
        chat = model.start_chat(history=[])
        response = chat.send_message("Hello")
        print(f"Success! Response: {response.text}")
    except Exception as e:
        print(f"Failed with {model_name}: {e}")
