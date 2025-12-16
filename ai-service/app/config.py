import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    AI_SERVICE_HOST: str = os.getenv("AI_SERVICE_HOST", "0.0.0.0")
    AI_SERVICE_PORT: int = int(os.getenv("AI_SERVICE_PORT", "5000"))
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "info")
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY")

settings = Settings()
