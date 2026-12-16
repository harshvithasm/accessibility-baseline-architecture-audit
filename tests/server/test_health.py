from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_endpoint_returns_online_status():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "online",
        "message": "Python backend is running successfully"
    }