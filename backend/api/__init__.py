from .health import router as health_router
from .predict import router as predict_router
from .upload import router as upload_router
from .url_extract import router as url_router
from .history import router as history_router
from .model_info import router as model_info_router

__all__ = [
    "health_router",
    "predict_router",
    "upload_router",
    "url_router",
    "history_router",
    "model_info_router",
]

