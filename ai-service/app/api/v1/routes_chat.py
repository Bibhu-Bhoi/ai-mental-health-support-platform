from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from app.core.chat_engine import chat_engine

router = APIRouter(prefix="/chat", tags=["chat"])

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[dict]] = None

class ChatResponse(BaseModel):
    reply: str

@router.post("", response_model=ChatResponse)
async def chat(payload: ChatRequest):
    reply = chat_engine.get_response(payload.message, payload.history)
    return ChatResponse(reply=reply)
