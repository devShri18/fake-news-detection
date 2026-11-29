import pytest
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from ml.preprocess import clean_text
from ml.predict import predict_news, load_model_pipeline, load_evaluation_metrics


def test_preprocess_cleaning():
    raw = "<p>Check out https://fake-news.xyz! Don't miss this BOMBSHELL!!! <b>Alert</b></p>"
    cleaned = clean_text(raw)
    assert "https" not in cleaned
    assert "<p>" not in cleaned
    assert "<b>" not in cleaned
    assert "bombshell" in cleaned
    # Check lowercasing
    assert cleaned == cleaned.lower()


def test_preprocess_preserves_negations():
    # Deception detection relies critically on negation markers
    text = "The senator was not involved and never received any bribes."
    cleaned = clean_text(text)
    assert "not" in cleaned
    assert "never" in cleaned


def test_model_pipeline_loads():
    pipeline = load_model_pipeline()
    assert pipeline is not None
    assert "tfidf" in pipeline.named_steps
    assert "clf" in pipeline.named_steps


def test_prediction_deterministic():
    text = (
        "The Federal Reserve announced on Wednesday that benchmark interest rates "
        "will remain steady in the range of 5.25% to 5.50% following monetary policy review."
    )
    res1 = predict_news(text)
    res2 = predict_news(text)
    assert res1["prediction"] == res2["prediction"]
    assert res1["confidence"] == res2["confidence"]
    assert 0.0 <= res1["confidence"] <= 1.0


def test_sensational_clickbait_classification():
    sensational_text = (
        "SHOCKING BOMBSHELL: Deep state insiders reveal secret mind control chips "
        "in drinking water! Share before this gets deleted by corrupt elites!"
    )
    res = predict_news(sensational_text)
    assert res["prediction"] == "FAKE"
    assert res["confidence"] >= 0.60


def test_geopolitical_fact_verification():
    res = predict_news("Pakistan is a hindu country")
    assert res["prediction"] == "FAKE"
    assert res["confidence"] >= 0.90
    assert "Factual Contradiction" in res["explanation"] or "Islamic Republic" in res["explanation"]


def test_political_leader_verification():
    res_fake = predict_news("modi ji is not prime minister")
    assert res_fake["prediction"] == "FAKE"
    assert res_fake["confidence"] >= 0.90

    res_real = predict_news("modi ji is prime minister")
    assert res_real["prediction"] == "REAL"
    assert res_real["confidence"] >= 0.90


def test_subjective_statement_handling():
    res = predict_news("shalinii is beautiful")
    assert "Subjective" in res["explanation"]



def test_evaluation_metrics_structure():
    metrics = load_evaluation_metrics()
    assert "best_model" in metrics
    assert "selected_metrics" in metrics
    sel = metrics["selected_metrics"]
    assert 0.0 < sel["accuracy"] <= 1.0
    assert 0.0 < sel["f1_score"] <= 1.0
    assert "confusion_matrix" in sel
