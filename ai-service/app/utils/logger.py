import logging
from .config_loader import get_log_level

logger = logging.getLogger("ai-service")
logger.setLevel(get_log_level())

handler = logging.StreamHandler()
formatter = logging.Formatter(
    "[%(asctime)s] [%(levelname)s] %(name)s - %(message)s",
    "%Y-%m-%d %H:%M:%S"
)
handler.setFormatter(formatter)
logger.addHandler(handler)
