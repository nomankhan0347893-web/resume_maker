// tests/test_generate.py
import pytest
from fastapi import status

def test_generate_resume_success(monkeypatch, client):
    # Mock the generate_documents function to return deterministic output
    def mock_generate_documents(llm, candidate_detail, job_ad, tone):
        return (
            f"Resume content for {candidate_detail}",
            f"Cover letter content for {candidate_detail}"
        )
    monkeypatch.setattr("utils.chains.generate_documents", mock_generate_documents)
    payload = {
        "candidate_details": "John Doe, Software Engineer",
        "job_ad": "Software Engineer at Acme",
        "tone": "professional"
    }
    response = client.post("/api/generate-resume", json=payload)
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert "resume_text" in data and "cover_letter_text" in data
    assert data["resume_text"].startswith("Resume content")
    assert data["cover_letter_text"].startswith("Cover letter content")
