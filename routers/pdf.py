from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import base64

from utils.pdf_export import resume_markdown_to_pdf_bytes, cover_letter_markdown_to_pdf_bytes

router = APIRouter()

class ExportRequest(BaseModel):
    resume_text: str
    cover_letter_text: str
    candidate_name: str | None = None

class ExportResponse(BaseModel):
    resume_pdf_base64: str
    cover_letter_pdf_base64: str

@router.post("/export-pdf", response_model=ExportResponse)
async def export_pdf(req: ExportRequest):
    try:
        resume_bytes = resume_markdown_to_pdf_bytes(req.resume_text)
        cover_bytes = cover_letter_markdown_to_pdf_bytes(
            req.cover_letter_text, candidate_name=req.candidate_name or ""
        )
        resume_b64 = base64.b64encode(resume_bytes).decode('utf-8')
        cover_b64 = base64.b64encode(cover_bytes).decode('utf-8')
        return ExportResponse(
            resume_pdf_base64=resume_b64,
            cover_letter_pdf_base64=cover_b64,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
