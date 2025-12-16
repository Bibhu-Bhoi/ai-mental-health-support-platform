import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="ai-service/.env")
api_key = os.getenv("GEMINI_API_KEY")

print(f"Testing Gemini with Key: {api_key[:5]}...")

try:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel("gemini-1.0-pro-001")
    
    print("Sending message...")
    chat = model.start_chat(history=[])
    response = chat.send_message("Hello from debugger")
    print(f"Success! Response: {response.text}")
except Exception as e:
    print("ERROR OCCURRED:")
    print(e)
    print("Listing available models:")
    for m in genai.list_models():
        print(f"MODEL_NAME: {m.name}")
