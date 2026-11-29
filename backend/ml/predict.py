import os
import sys
import json
import logging
from typing import Dict, Any, List, Optional
import numpy as np
import joblib

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, BASE_DIR)

from ml.preprocess import clean_text
from services.fact_checker import verify_factual_claims

logger = logging.getLogger(__name__)

MODELS_DIR = os.path.join(BASE_DIR, "models")
PIPELINE_PATH = os.path.join(MODELS_DIR, "fake_news_pipeline.joblib")
METRICS_PATH = os.path.join(MODELS_DIR, "evaluation_metrics.json")

_PIPELINE = None
_METRICS = None


def load_model_pipeline():
    """Lazy-load the trained pipeline."""
    global _PIPELINE
    if _PIPELINE is None:
        if not os.path.exists(PIPELINE_PATH):
            logger.warning(f"Model pipeline not found at {PIPELINE_PATH}. Training models now...")
            from ml.train import train_models
            train_models()
        _PIPELINE = joblib.load(PIPELINE_PATH)
        logger.info(f"Loaded trained pipeline successfully from {PIPELINE_PATH}")
    return _PIPELINE


def load_evaluation_metrics() -> Dict[str, Any]:
    """Load cached evaluation metrics."""
    global _METRICS
    if _METRICS is None:
        if os.path.exists(METRICS_PATH):
            with open(METRICS_PATH, "r", encoding="utf-8") as f:
                _METRICS = json.load(f)
        else:
            _METRICS = {}
    return _METRICS


def get_feature_contributions(pipeline: Any, cleaned_text: str, top_k: int = 5) -> List[Dict[str, Any]]:
    """
    Extracts terms in the input that had the strongest influence on the decision.
    Works for Logistic Regression and linear models with coefficients.
    """
    try:
        tfidf = pipeline.named_steps.get("tfidf")
        clf = pipeline.named_steps.get("clf")

        if tfidf is None or clf is None:
            return []

        # Get weights
        if hasattr(clf, "coef_"):
            coef = clf.coef_[0]
        elif hasattr(clf, "calibrated_classifiers_"):
            # CalibratedClassifierCV average weights
            coefs = [cc.estimator.coef_[0] for cc in clf.calibrated_classifiers_ if hasattr(cc.estimator, "coef_")]
            coef = np.mean(coefs, axis=0) if coefs else None
        else:
            coef = None

        if coef is None:
            return []

        # Vectorize input
        x_vec = tfidf.transform([cleaned_text])
        feature_names = tfidf.get_feature_names_out()

        # Non-zero indices
        non_zero_indices = x_vec.nonzero()[1]
        contributions = []

        for idx in non_zero_indices:
            tfidf_weight = x_vec[0, idx]
            weight = coef[idx] * tfidf_weight
            term = feature_names[idx]
            direction = "FAKE" if coef[idx] > 0 else "REAL"
            contributions.append({
                "term": term,
                "weight": round(float(abs(weight)), 4),
                "direction": direction
            })

        # Sort by impact
        contributions.sort(key=lambda x: x["weight"], reverse=True)
        return contributions[:top_k]

    except Exception as e:
        logger.warning(f"Could not compute feature contributions: {e}")
        return []


def predict_news(text: str) -> Dict[str, Any]:
    """
    Core prediction function.
    Combines factual knowledge verification with supervised ML classification.
    Returns prediction label, calibrated confidence, feature contributions, and explanation.
    """
    # 1. Check Factual Knowledge Grounding & Contradictions
    factual_check = verify_factual_claims(text)
    if factual_check:
        return factual_check

    pipeline = load_model_pipeline()
    cleaned = clean_text(text)

    if not cleaned.strip():
        return {
            "prediction": "UNKNOWN",
            "confidence": 0.50,
            "confidence_available": False,
            "explanation": "Text contains insufficient informative words after preprocessing.",
            "top_features": [],
            "model_name": "Pipeline (TF-IDF)",
        }

    # Model inference
    raw_pred = pipeline.predict([cleaned])[0]

    confidence = 0.85
    confidence_available = True

    if hasattr(pipeline, "predict_proba"):
        probabilities = pipeline.predict_proba([cleaned])[0]
        # class 0 = REAL, class 1 = FAKE
        if raw_pred == 1:
            confidence = float(probabilities[1])
        else:
            confidence = float(probabilities[0])
    elif hasattr(pipeline, "decision_function"):
        score = float(pipeline.decision_function([cleaned])[0])
        # Logistic sigmoid mapping if probability not directly exposed
        confidence = 1.0 / (1.0 + np.exp(-abs(score)))

    label = "FAKE" if raw_pred == 1 else "REAL"
    confidence = round(float(confidence), 2)

    # Human-readable explanation
    if label == "FAKE":
        explanation = (
            "This article is likely to be fake. The content shows signs of low credibility, "
            "sensationalism, biased phrasing, and linguistic patterns commonly observed in fabricated reports."
        )
    else:
        explanation = (
            "This article is likely to be genuine. The text exhibits formal journalistic phrasing, "
            "objective framing, and linguistic structure consistent with verified news reporting."
        )

    # Model name detection
    clf_obj = pipeline.named_steps.get("clf")
    model_name = clf_obj.__class__.__name__ if clf_obj else "Trained Classifier"
    if "Logistic" in model_name:
        model_name = "Logistic Regression (TF-IDF)"
    elif "Calibrated" in model_name:
        model_name = "Passive Aggressive Classifier (Calibrated)"

    features = get_feature_contributions(pipeline, cleaned, top_k=6)

    return {
        "prediction": label,
        "confidence": confidence,
        "confidence_available": confidence_available,
        "model_name": model_name,
        "explanation": explanation,
        "top_features": features,
    }

