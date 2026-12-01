from fastapi import APIRouter
from pydantic import BaseModel
import os

from utils.llm import get_llm
from utils.llm_provider import ensure_llm_env
from utils.chains import generate_documents

router = APIRouter()

class GenerateRequest(BaseModel):
    candidate_details: str
    job_ad: str
    tone: str = "professional"

class GenerateResponse(BaseModel):
    resume_text: str
    cover_letter_text: str

@router.post("/generate-resume", response_model=GenerateResponse)
async def generate_resume(req: GenerateRequest):
    """Generate a resume and cover letter using the configured LLM.

    The LLM provider, model, and temperature are read from environment variables:
    - LLM_PROVIDER (e.g., "ollama", "mistral", "gemini")
    - LLM_MODEL (e.g., "phi", "mistral-large", "gemini-pro")
    - LLM_TEMPERATURE (float, default 0.7)
    """
    provider = os.getenv("LLM_PROVIDER", "ollama")
    model_name = os.getenv("LLM_MODEL", "phi")
    temperature = float(os.getenv("LLM_TEMPERATURE", "0.7"))
    # Validate required environment variables for the selected provider
    ensure_llm_env(provider)
    llm = get_llm(provider, model_name, temperature)
    resume_text, cover_letter_text = generate_documents(
        llm, req.candidate_details, req.job_ad, req.tone
    )
    return GenerateResponse(
        resume_text=resume_text,
        cover_letter_text=cover_letter_text,
    )
