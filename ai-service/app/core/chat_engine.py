import google.generativeai as genai
from app.config import settings

class GeminiChatEngine:
    def __init__(self):
        if not settings.GEMINI_API_KEY:
            print("Warning: GEMINI_API_KEY not set.")
            self.model = None
            return

        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model = genai.GenerativeModel("models/gemini-2.0-flash")

    def get_response(self, message: str, history: list = None) -> str:
        try:
            if not self.model:
                raise Exception("Model not configured")
                
            # Construct a context-aware system prompt
            system_prompt = (
                "You are MindCare AI, a compassionate and professional mental health support assistant. "
                "Your goal is to provide empathetic, non-judgmental, and helpful responses to students. "
                "Keep your responses concise (2-3 sentences max) unless a longer explanation is needed. "
                "Do not diagnose medical conditions. If a user seems to be in immediate danger, guide them to seek professional help. "
                "Current conversation context: User is a student."
            )
            
            # Simple history formatting if provided
            history_context = ""
            if history:
                for msg in history[-5:]: # Keep last 5 messages for context
                    role = "User" if msg.get("sender") == "user" else "Assistant"
                    history_context += f"{role}: {msg.get('text', '')}\n"
            
            full_prompt = f"{system_prompt}\n\n{history_context}User: {message}\nAssistant:"
            
            response = self.model.generate_content(full_prompt)
            return response.text.strip()
            
        except Exception as e:
            print(f"Gemini API Error: {e}")
            # Smart Local Fallback (Rule-based)
            msg_lower = message.lower()
            
            if "sad" in msg_lower or "depressed" in msg_lower or "lonely" in msg_lower:
                return "I hear the heaviness in your words. It takes courage to share that. How long have you been feeling this way?"
            elif "anxious" in msg_lower or "worry" in msg_lower or "scared" in msg_lower:
                return "Anxiety can be overwhelming. Try to take a slow, deep breath with me. What is on your mind right now?"
            elif "stress" in msg_lower or "tired" in msg_lower or "busy" in msg_lower:
                return "It sounds like you're carrying a heavy load. Remember to be kind to yourself. What's one small thing you can do to rest today?"
            elif "help" in msg_lower or "support" in msg_lower:
                return "I'm here for you. We can talk through whatever is troubling you. You're not alone in this."
            elif "hello" in msg_lower or "hi" in msg_lower or "hey" in msg_lower:
                return "Hello. I'm MindCare AI. I'm here to listen and support you. How are you feeling today?"
            elif "thank" in msg_lower:
                return "You're very welcome. I'm glad I could be here for you."
            
            import random
            general_responses = [
                "I'm listening. Please go on.",
                "Tell me more about that.",
                "How does that make you feel?",
                "It sounds like this is important to you.",
                "I understand. Take your time."
            ]
            return random.choice(general_responses)

chat_engine = GeminiChatEngine()
