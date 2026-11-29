import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text
from .connection import Base


class PredictionHistory(Base):
    __tablename__ = "prediction_history"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    article_text = Column(Text, nullable=False)
    prediction = Column(String(10), nullable=False)  # "FAKE" or "REAL"
    confidence = Column(Float, nullable=False)  # 0.0 - 1.0
    confidence_available = Column(Boolean, default=True)
    model_name = Column(String(100), default="Logistic Regression (TF-IDF)")
    word_count = Column(Integer, default=0)
    char_count = Column(Integer, default=0)
    processing_time_ms = Column(Float, default=0.0)
    sentiment_label = Column(String(20), nullable=True)  # POSITIVE, NEGATIVE, NEUTRAL
    sentiment_score = Column(Float, nullable=True)
    top_keywords = Column(Text, nullable=True)  # JSON-encoded array
    created_at = Column(DateTime, default=datetime.datetime.utcnow, index=True)


class AppSetting(Base):
    __tablename__ = "app_settings"

    key = Column(String(50), primary_key=True)
    value = Column(String(255), nullable=False)

