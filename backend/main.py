import logging
import os
import sys
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

# Ensure path resolution
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from database.connection import init_db
from api.health import router as health_router
from api.predict import router as predict_router
from api.upload import router as upload_router
from api.url_extract import router as url_router
from api.history import router as history_router
from api.model_info import router as model_info_router
from ml.predict import load_model_pipeline

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("fake_news_backend")


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize Database and Warm ML Model
    logger.info("Initializing database tables...")
    init_db()

    logger.info("Checking/Loading ML Model Pipeline...")
    try:
        load_model_pipeline()
        logger.info("ML Model Pipeline ready.")
    except Exception as e:
        logger.error(f"Failed to load ML model on startup: {e}")

    yield

    # Shutdown
    logger.info("Application shutting down...")


app = FastAPI(
    title="Fake News Detector API",
    description="Backend API for Fake News Detection using Machine Learning and NLP",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
    lifespan=lifespan
)

# CORS Configuration
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled error processing {request.method} {request.url.path}: {exc}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "error": "Internal Server Error",
            "message": "An unexpected error occurred while processing your request. Please try again."
        }
    )

# Include Routers
app.include_router(health_router, prefix="/api")
app.include_router(model_info_router, prefix="/api")
app.include_router(predict_router, prefix="/api")
app.include_router(upload_router, prefix="/api")
app.include_router(url_router, prefix="/api")
app.include_router(history_router, prefix="/api")


@app.get("/")
def read_root():
    return {
        "title": "Fake News Detection API",
        "status": "online",
        "documentation": "/api/docs",
        "endpoints": {
            "health": "/api/health",
            "model_info": "/api/model-info",
            "predict": "/api/predict",
            "upload": "/api/upload",
            "extract_url": "/api/extract-url",
            "history": "/api/history",
        }
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)

