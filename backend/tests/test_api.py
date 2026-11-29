import pytest
from fastapi.testclient import TestClient
import os
import sys

# Ensure backend root is in sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from main import app
from database.connection import init_db

# Initialize database for tests
init_db()

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "version" in data


def test_model_info_endpoint():
    response = client.get("/api/model-info")
    assert response.status_code == 200
    data = response.json()
    assert "model_name" in data
    assert "evaluation_metrics" in data
    assert "confusion_matrix" in data


def test_predict_valid_article():
    sample_text = (
        "The United States Senate voted 69 to 30 on Tuesday to approve a landmark "
        "$1 trillion bipartisan infrastructure bill. The legislation allocates funds "
        "for roads, bridges, public transit, and clean drinking water."
    )
    response = client.post("/api/predict", json={"text": sample_text, "save_history": True})
    assert response.status_code == 200
    data = response.json()
    assert data["prediction"] in ("REAL", "FAKE")
    assert 0.0 <= data["confidence"] <= 1.0
    assert data["word_count"] > 10
    assert "statistics" in data
    assert "sentiment" in data
    assert "explanation" in data


def test_predict_short_input_rejected():
    response = client.post("/api/predict", json={"text": "Short", "save_history": False})
    assert response.status_code in (400, 422)


def test_predict_empty_input_rejected():
    response = client.post("/api/predict", json={"text": "", "save_history": False})
    assert response.status_code in (400, 422)


def test_upload_invalid_file_rejected():
    files = {"file": ("malicious.exe", b"binarycontent", "application/octet-stream")}
    response = client.post("/api/upload", files=files)
    assert response.status_code == 400
    assert "Unsupported file format" in response.json()["detail"]


def test_upload_valid_txt_file():
    txt_content = b"This is a legitimate news article about scientific advancements in biotechnology."
    files = {"file": ("news_sample.txt", txt_content, "text/plain")}
    response = client.post("/api/upload", files=files)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "extracted_text" in data
    assert "scientific advancements" in data["extracted_text"]


def test_history_workflow():
    # Insert prediction
    sample_text = "Breaking report: Undercover agents verify scientific progress at university symposium."
    pred_res = client.post("/api/predict", json={"text": sample_text, "save_history": True})
    assert pred_res.status_code == 200

    # Fetch history
    hist_res = client.get("/api/history")
    assert hist_res.status_code == 200
    hist_data = hist_res.json()
    assert hist_data["total"] >= 1
    assert len(hist_data["items"]) >= 1

    first_id = hist_data["items"][0]["id"]
    # Delete item
    del_res = client.delete(f"/api/history/{first_id}")
    assert del_res.status_code == 200
    assert del_res.json()["success"] is True

