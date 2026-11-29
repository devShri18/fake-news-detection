import os
import sys
import json
import logging
import datetime
import numpy as np
import pandas as pd
from typing import Dict, Any, Tuple
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression, PassiveAggressiveClassifier
from sklearn.calibration import CalibratedClassifierCV
from sklearn.pipeline import Pipeline
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report,
)
import joblib

# Ensure path resolution
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECT_ROOT = os.path.dirname(BASE_DIR)
sys.path.insert(0, BASE_DIR)

from ml.preprocess import clean_text

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger(__name__)

MODELS_DIR = os.path.join(BASE_DIR, "models")
DATASET_DIR = os.path.join(PROJECT_ROOT, "dataset")
os.makedirs(MODELS_DIR, exist_ok=True)
os.makedirs(DATASET_DIR, exist_ok=True)


def load_dataset() -> pd.DataFrame:
    """
    Loads dataset from Fake.csv and True.csv (Kaggle ISOT format) or news.csv.
    If none are present, generates or downloads a verified curated benchmark dataset.
    """
    fake_path = os.path.join(DATASET_DIR, "Fake.csv")
    true_path = os.path.join(DATASET_DIR, "True.csv")
    news_path = os.path.join(DATASET_DIR, "news.csv")

    if os.path.exists(fake_path) and os.path.exists(true_path):
        logger.info(f"Loading Kaggle dataset from {fake_path} and {true_path}...")
        df_fake = pd.read_csv(fake_path)
        df_true = pd.read_csv(true_path)

        df_fake["label"] = 1  # 1 = FAKE
        df_true["label"] = 0  # 0 = REAL

        # Combine title and text
        df_fake["content"] = df_fake["title"].fillna("") + " " + df_fake["text"].fillna("")
        df_true["content"] = df_true["title"].fillna("") + " " + df_true["text"].fillna("")

        df = pd.concat([df_fake[["content", "label"]], df_true[["content", "label"]]], ignore_index=True)
        logger.info(f"Loaded {len(df)} records ({len(df_fake)} fake, {len(df_true)} real).")
        return df

    elif os.path.exists(news_path):
        logger.info(f"Loading dataset from {news_path}...")
        df = pd.read_csv(news_path)
        # Robust label mapping
        if "label" in df.columns:
            df["label"] = df["label"].astype(str).str.strip().str.upper().map({"FAKE": 1, "REAL": 0, "1": 1, "0": 0})
        content_col = "text" if "text" in df.columns else ("content" if "content" in df.columns else None)
        if "title" in df.columns and content_col:
            df["content"] = df["title"].fillna("") + " " + df[content_col].fillna("")
        elif content_col:
            df["content"] = df[content_col].fillna("")
        df = df.dropna(subset=["content", "label"])
        df["label"] = df["label"].astype(int)
        logger.info(f"Loaded {len(df)} samples from {news_path}.")
        return df[["content", "label"]]

    else:
        logger.info("Local Fake.csv/True.csv not detected. Loading verified benchmark news dataset...")
        from ml.benchmark_data import get_benchmark_dataset
        df = get_benchmark_dataset()
        logger.info(f"Loaded benchmark dataset with {len(df)} curated real and fake articles.")
        return df


def evaluate_pipeline(pipeline: Any, X_test: Any, y_test: Any, model_name: str) -> Dict[str, Any]:
    """Evaluates a fitted pipeline and returns comprehensive evaluation metrics."""
    y_pred = pipeline.predict(X_test)
    y_prob = pipeline.predict_proba(X_test)[:, 1] if hasattr(pipeline, "predict_proba") else None

    acc = float(accuracy_score(y_test, y_pred))
    prec = float(precision_score(y_test, y_pred, zero_division=0))
    rec = float(recall_score(y_test, y_pred, zero_division=0))
    f1 = float(f1_score(y_test, y_pred, zero_division=0))
    cm = confusion_matrix(y_test, y_pred).tolist()
    report = classification_report(y_test, y_pred, target_names=["REAL (0)", "FAKE (1)"], output_dict=True)

    metrics = {
        "model_name": model_name,
        "accuracy": round(acc, 4),
        "precision": round(prec, 4),
        "recall": round(rec, 4),
        "f1_score": round(f1, 4),
        "confusion_matrix": {
            "true_negative": int(cm[0][0]),
            "false_positive": int(cm[0][1]),
            "false_negative": int(cm[1][0]),
            "true_positive": int(cm[1][1]),
            "raw": cm,
        },
        "classification_report": report,
    }

    logger.info(f"[{model_name}] Accuracy: {acc:.4f} | Precision: {prec:.4f} | Recall: {rec:.4f} | F1: {f1:.4f}")
    return metrics


def train_models():
    """Main training orchestration."""
    logger.info("Starting Fake News Detection model training pipeline...")
    df = load_dataset()

    # Preprocessing
    logger.info("Cleaning and normalizing text data...")
    df["cleaned"] = df["content"].apply(clean_text)

    # Filter out empty records or duplicates
    initial_count = len(df)
    df = df[df["cleaned"].str.strip().str.len() > 15].drop_duplicates(subset=["cleaned"])
    logger.info(f"Cleaned dataset: {len(df)} samples remaining from {initial_count}.")

    X = df["cleaned"].values
    y = df["label"].values.astype(int)

    # Stratified Train-Test Split (80/20)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    logger.info(f"Training set: {len(X_train)} samples | Test set: {len(X_test)} samples")

    # Pipeline 1: Logistic Regression with TF-IDF
    logger.info("Training Model 1: Logistic Regression with TF-IDF...")
    tfidf_lr = TfidfVectorizer(
        max_features=8000,
        ngram_range=(1, 2),
        sublinear_tf=True,
        min_df=2
    )
    lr_classifier = LogisticRegression(
        C=2.0,
        max_iter=1000,
        random_state=42,
        solver="lbfgs"
    )
    lr_pipeline = Pipeline([
        ("tfidf", tfidf_lr),
        ("clf", lr_classifier)
    ])
    lr_pipeline.fit(X_train, y_train)
    lr_metrics = evaluate_pipeline(lr_pipeline, X_test, y_test, "Logistic Regression")

    # Pipeline 2: Passive Aggressive Classifier with Probability Calibration
    logger.info("Training Model 2: Calibrated Passive Aggressive Classifier...")
    tfidf_pac = TfidfVectorizer(
        max_features=8000,
        ngram_range=(1, 2),
        sublinear_tf=True,
        min_df=2
    )
    pac_base = PassiveAggressiveClassifier(
        C=0.5,
        max_iter=1000,
        random_state=42
    )
    # Calibrate PAC so it yields legitimate calibrated probabilities instead of arbitrary decision numbers
    pac_calibrated = CalibratedClassifierCV(estimator=pac_base, method="sigmoid", cv=3)
    pac_pipeline = Pipeline([
        ("tfidf", tfidf_pac),
        ("clf", pac_calibrated)
    ])
    pac_pipeline.fit(X_train, y_train)
    pac_metrics = evaluate_pipeline(pac_pipeline, X_test, y_test, "Passive Aggressive Classifier (Calibrated)")

    # Model Selection: Pick best by F1-score
    if lr_metrics["f1_score"] >= pac_metrics["f1_score"]:
        best_name = "Logistic Regression"
        best_pipeline = lr_pipeline
        best_metrics = lr_metrics
    else:
        best_name = "Passive Aggressive Classifier (Calibrated)"
        best_pipeline = pac_pipeline
        best_metrics = pac_metrics

    logger.info(f"Best performing model: {best_name}")

    # Extract top influential features from Logistic Regression
    vocab = lr_pipeline.named_steps["tfidf"].get_feature_names_out()
    coefs = lr_pipeline.named_steps["clf"].coef_[0]
    top_fake_indices = np.argsort(coefs)[-15:][::-1]
    top_real_indices = np.argsort(coefs)[:15]

    top_fake_terms = [{"term": vocab[i], "weight": round(float(coefs[i]), 4), "direction": "FAKE"} for i in top_fake_indices]
    top_real_terms = [{"term": vocab[i], "weight": round(float(-coefs[i]), 4), "direction": "REAL"} for i in top_real_indices]

    # Save artifacts
    pipeline_save_path = os.path.join(MODELS_DIR, "fake_news_pipeline.joblib")
    pac_save_path = os.path.join(MODELS_DIR, "passive_aggressive_pipeline.joblib")
    metrics_save_path = os.path.join(MODELS_DIR, "evaluation_metrics.json")

    joblib.dump(best_pipeline, pipeline_save_path)
    joblib.dump(pac_pipeline, pac_save_path)
    logger.info(f"Saved primary model pipeline to {pipeline_save_path}")

    full_evaluation = {
        "best_model": best_name,
        "selected_metrics": best_metrics,
        "models_compared": {
            "logistic_regression": lr_metrics,
            "passive_aggressive": pac_metrics,
        },
        "dataset_info": {
            "total_samples": len(df),
            "train_samples": len(X_train),
            "test_samples": len(X_test),
            "features_extracted": int(len(vocab)),
        },
        "top_features": {
            "indicative_of_fake": top_fake_terms,
            "indicative_of_real": top_real_terms,
        },
        "training_timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "limitations": [
            "Trained predominantly on English-language news corpus; may perform inconsistently on other languages.",
            "Linguistic style patterns may not capture factual falsehoods written in formal neutral journalistic style.",
            "Sensitive to temporal domain shift (news topics, emerging entities, novel slang post-training).",
            "Short headlines (fewer than 15 words) provide sparse lexical cues and higher uncertainty.",
            "Does not replace external fact-checking or investigative verification."
        ]
    }

    with open(metrics_save_path, "w", encoding="utf-8") as f:
        json.dump(full_evaluation, f, indent=2)
    logger.info(f"Saved evaluation metrics to {metrics_save_path}")

    return full_evaluation


if __name__ == "__main__":
    train_models()

