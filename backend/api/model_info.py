from fastapi import APIRouter
from ml.predict import load_evaluation_metrics, load_model_pipeline
from schemas.model_info import ModelInfoResponse

router = APIRouter(tags=["Model Info"])


@router.get("/model-info", response_model=ModelInfoResponse)
def get_model_info():
    # Ensure pipeline is loaded (which triggers training if absent)
    pipeline = load_model_pipeline()
    metrics_data = load_evaluation_metrics()

    best_name = metrics_data.get("best_model", "Logistic Regression (TF-IDF)")
    selected = metrics_data.get("selected_metrics", {})
    cm = selected.get("confusion_matrix", {})
    dataset_info = metrics_data.get("dataset_info", {})

    return ModelInfoResponse(
        model_name=best_name,
        version="1.0.0",
        trained_date=metrics_data.get("training_timestamp", "2025-01-01T00:00:00"),
        supported_language="English (en)",
        dataset_name="Fake and Real News Dataset (ISOT / Curated Benchmark)",
        dataset_samples=dataset_info.get("total_samples", 0),
        algorithms_compared=["Logistic Regression", "Passive Aggressive Classifier (Calibrated)"],
        best_model=best_name,
        evaluation_metrics=selected,
        confusion_matrix=cm,
        limitations=metrics_data.get("limitations", [
            "Dataset bias: news domains are subject to temporal distribution shifts.",
            "Short headlines lack full contextual cues.",
            "Satirical news and irony may be misclassified without broader social context.",
            "Does not replace independent human journalistic verification."
        ])
    )


@router.get("/model-metrics")
def get_full_metrics():
    """Returns complete evaluation metrics including both models comparison."""
    pipeline = load_model_pipeline()
    return load_evaluation_metrics()

