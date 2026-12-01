import pytest
from fastapi.testclient import TestClient
from main import app as fastapi_app

@pytest.fixture(scope="session")
def client():
    with TestClient(fastapi_app) as c:
        yield c
