from typing import List, Optional
from pydantic import BaseModel, ConfigDict


class HistoryItem(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    article_preview: str
    full_text: str
    prediction: str
    confidence: float
    model_name: str
    word_count: int
    char_count: int
    processing_time_ms: float
    sentiment_label: Optional[str] = None
    created_at: str


class HistoryListResponse(BaseModel):
    items: List[HistoryItem]
    total: int
