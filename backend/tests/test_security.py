import pytest
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from services.ssrf_guard import validate_url_safe, is_ip_forbidden
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_ssrf_rejects_localhost():
    is_safe, msg = validate_url_safe("http://localhost:8000/admin")
    assert is_safe is False
    assert "Access to localhost and internal destinations is prohibited" in msg or "restricted" in msg


def test_ssrf_rejects_loopback_ip():
    is_safe, msg = validate_url_safe("http://127.0.0.1:8080/secret")
    assert is_safe is False


def test_ssrf_rejects_private_class_a():
    assert is_ip_forbidden("10.0.0.1") is True
    assert is_ip_forbidden("10.254.0.1") is True


def test_ssrf_rejects_private_class_b():
    assert is_ip_forbidden("172.16.0.1") is True
    assert is_ip_forbidden("172.31.255.255") is True


def test_ssrf_rejects_private_class_c():
    assert is_ip_forbidden("192.168.1.1") is True
    assert is_ip_forbidden("192.168.0.254") is True


def test_ssrf_rejects_aws_metadata_ip():
    assert is_ip_forbidden("169.254.169.254") is True


def test_ssrf_rejects_disallowed_schemes():
    is_safe, msg = validate_url_safe("file:///etc/passwd")
    assert is_safe is False
    assert "Only HTTP and HTTPS URLs are permitted" in msg

    is_safe, msg = validate_url_safe("ftp://ftp.example.com/file")
    assert is_safe is False


def test_api_extract_url_blocks_internal_target():
    response = client.post("/api/extract-url", json={"url": "http://127.0.0.1:8000/internal"})
    assert response.status_code == 400
    assert "Security Validation Failed" in response.json()["detail"] or "prohibited" in response.json()["detail"]

