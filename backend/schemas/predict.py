from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field


class PredictRequest(BaseModel):
    text: str = Field(..., min_length=10, max_length=15000, description="News text or headline to analyze")
    save_history: bool = Field(default=True, description="Whether to store prediction in database")


class FeatureContribution(BaseModel):
    term: str
    weight: float
    direction: str  # "FAKE" or "REAL"


class TextStatistics(BaseModel):
    total_words: int
    total_chars: int
    sentence_count: int
    avg_word_length: float


class SentimentResult(BaseModel):
    label: str  # "POSITIVE", "NEGATIVE", "NEUTRAL"
    score: float
    subjectivity: Optional[float] = None


class PredictResponse(BaseModel):
    prediction: str  # "FAKE" or "REAL"
    confidence: float  # 0.0 to 1.0 (e.g. 0.87 -> 87%)
    confidence_available: bool = True
    model_name: str
    word_count: int
    char_count: int
    processing_time_ms: float
    explanation: str
    statistics: TextStatistics
    sentiment: SentimentResult
    top_features: List[FeatureContribution]
    word_frequencies: List[Dict[str, Any]]
    disclaimer: str = (
        "AI predictions are estimates and do not independently verify factual accuracy. "
        "Cross-check important claims with reliable sources."
    )
    timestamp: str

