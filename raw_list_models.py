import requests
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="ai-service/.env")
api_key = os.getenv("GEMINI_API_KEY")

url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"
response = requests.get(url)
print(response.text)
