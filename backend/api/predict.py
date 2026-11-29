import time
from datetime import datetime, timezone
import json
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database.connection import get_db
from database.models import PredictionHistory
from schemas.predict import PredictRequest, PredictResponse, FeatureContribution, TextStatistics, SentimentResult
from ml.predict import predict_news
from services.text_analysis import compute_text_statistics, compute_word_frequencies, compute_sentiment

router = APIRouter(tags=["Prediction"])


@router.post("/predict", response_model=PredictResponse)
def analyze_news(request: PredictRequest, db: Session = Depends(get_db)):
    raw_text = request.text.strip()
    if len(raw_text) < 10:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Input text is too short. Please provide at least 10 characters."
        )

    if len(raw_text) > 15000:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Input text exceeds maximum allowed limit (15,000 characters)."
        )

    start_time = time.perf_counter()

    # 1. Run ML Pipeline Inference
    ml_result = predict_news(raw_text)

    # 2. Compute descriptive statistics
    stats = compute_text_statistics(raw_text)
    word_freqs = compute_word_frequencies(raw_text, top_n=8)
    sentiment = compute_sentiment(raw_text)

    elapsed_ms = round((time.perf_counter() - start_time) * 1000, 2)
    timestamp_str = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")

    # 3. Save to database if enabled
    if request.save_history:
        try:
            top_kw_json = json.dumps([f["term"] for f in ml_result.get("top_features", [])])
            history_record = PredictionHistory(
                article_text=raw_text,
                prediction=ml_result["prediction"],
                confidence=ml_result["confidence"],
                confidence_available=ml_result["confidence_available"],
                model_name=ml_result["model_name"],
                word_count=stats["total_words"],
                char_count=stats["total_chars"],
                processing_time_ms=elapsed_ms,
                sentiment_label=sentiment["label"],
                sentiment_score=sentiment["score"],
                top_keywords=top_kw_json,
            )
            db.add(history_record)
            db.commit()
        except Exception as e:
            db.rollback()
            # Do not block response if history saving fails
            pass

    return PredictResponse(
        prediction=ml_result["prediction"],
        confidence=ml_result["confidence"],
        confidence_available=ml_result["confidence_available"],
        model_name=ml_result["model_name"],
        word_count=stats["total_words"],
        char_count=stats["total_chars"],
        processing_time_ms=elapsed_ms,
        explanation=ml_result["explanation"],
        statistics=TextStatistics(**stats),
        sentiment=SentimentResult(**sentiment),
        top_features=[FeatureContribution(**f) for f in ml_result.get("top_features", [])],
        word_frequencies=word_freqs,
        timestamp=timestamp_str,
    )
