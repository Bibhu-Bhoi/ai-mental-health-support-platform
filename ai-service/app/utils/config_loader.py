import logging
from app.config import settings

def get_log_level() -> int:
    level = settings.LOG_LEVEL.lower()
    if level == "debug":
        return logging.DEBUG
    if level == "warning":
        return logging.WARNING
    if level == "error":
        return logging.ERROR
    return logging.INFO
