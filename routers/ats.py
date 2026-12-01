from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import re

router = APIRouter()

class ATSRequest(BaseModel):
    resume_text: str
    job_ad: str

class ATSResponse(BaseModel):
    match_percentage: float
    missing_keywords: list[str]

def _extract_keywords(text: str) -> set[str]:
    # Simple keyword extraction: alphanumeric words longer than 2 chars
    return {w.lower() for w in re.findall(r"\b\w{3,}\b", text)}

@router.post("/ats-score", response_model=ATSResponse)
async def ats_score(req: ATSRequest):
    try:
        resume_words = _extract_keywords(req.resume_text)
        job_words = _extract_keywords(req.job_ad)
        if not job_words:
            raise HTTPException(status_code=400, detail="Job ad contains no extractable keywords.")
        matched = resume_words.intersection(job_words)
        match_percentage = round(len(matched) / len(job_words) * 100, 2)
        missing = sorted(list(job_words - matched))
        return ATSResponse(match_percentage=match_percentage, missing_keywords=missing)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
