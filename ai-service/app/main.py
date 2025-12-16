from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.api.v1.routes_healthcheck import router as health_router
from app.api.v1.routes_emotion import router as emotion_router
from app.api.v1.routes_journal import router as journal_router
from app.api.v1.routes_tests import router as tests_router
from app.api.v1.routes_chat import router as chat_router
from app.utils.logger import logger

def create_app() -> FastAPI:
    app = FastAPI(
        title="AI Mental Health AI Service",
        version="1.0.0"
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health_router, prefix="/api/v1")
    app.include_router(emotion_router, prefix="/api/v1")
    app.include_router(journal_router, prefix="/api/v1")
    app.include_router(tests_router, prefix="/api/v1")
    app.include_router(chat_router, prefix="/api/v1")

    return app

app = create_app()

if __name__ == "__main__":
    import uvicorn

    logger.info(
        f"Starting AI service on {settings.AI_SERVICE_HOST}:{settings.AI_SERVICE_PORT}"
    )
    uvicorn.run(
        "app.main:app",
        host=settings.AI_SERVICE_HOST,
        port=settings.AI_SERVICE_PORT,
        reload=True
    )
