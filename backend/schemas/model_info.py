from typing import Dict, Any, List, Optional
from pydantic import BaseModel


class ModelInfoResponse(BaseModel):
    model_name: str
    version: str
    trained_date: str
    supported_language: str
    dataset_name: str
    dataset_samples: int
    algorithms_compared: List[str]
    best_model: str
    evaluation_metrics: Dict[str, Any]
    confusion_matrix: Dict[str, Any]
    limitations: List[str]

