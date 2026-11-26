import pytest
from fastapi.testclient import TestClient
from app import app

@pytest.fixture(autouse=True)
def reset_state():
    client = TestClient(app)
    client.post("/reset")

def test_submit_data():
    client = TestClient(app)
    response = client.post("/submit", json={"key": "some_key", "value": "some_value"})
    assert response.status_code == 200
    assert response.json() == {"message": "Data submitted successfully"}

def test_fetch_data():
    client = TestClient(app)
    client.post("/submit", json={"key": "some_key", "value": "some_value"})
    response = client.get("/fetch")
    assert response.status_code == 200
    assert response.json() == [{"key": "some_key", "value": "some_value"}]

def test_reset_data():
    client = TestClient(app)
    client.post("/submit", json={"key": "some_key", "value": "some_value"})
    response = client.post("/reset")
    assert response.status_code == 200
    assert response.json() == {"message": "Data reset successfully"}
    response = client.get("/fetch")
    assert response.status_code == 200
    assert response.json() == []

def test_get_stats():
    client = TestClient(app)
    client.post("/submit", json={"key": "some_key", "value": "some_value"})
    response = client.get("/stats")
    assert response.status_code == 200
    assert response.json() == {"count": 1}

def test_get_logs():
    client = TestClient(app)
    client.post("/submit", json={"key": "some_key", "value": "some_value"})
    response = client.get("/logs")
    assert response.status_code == 200
    assert response.json() == [{"key": "some_key", "value": "some_value"}]

def test_invalid_submit_data():
    client = TestClient(app)
    response = client.post("/submit", json={"invalid_key": "some_value"})
    assert response.status_code == 422

def test_invalid_fetch_data():
    client = TestClient(app)
    response = client.get("/fetch")
    assert response.status_code == 200
    assert response.json() == []