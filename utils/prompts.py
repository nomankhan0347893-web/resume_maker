from langchain_core.prompts import ChatPromptTemplate
from pathlib import Path

PROMPT_DIR=Path(__file__).parent.parent /"prompts" 


def _load(file_name: str) -> str:
    return (PROMPT_DIR / file_name).read_text()

def get_resume_prompt() -> ChatPromptTemplate:
    system_text=_load("resume_prompt.txt")
    return ChatPromptTemplate.from_messages([
        ("system",
        system_text),
        ("human",
         "CANDIDATE DETAILS:\n{candidate_details}\n\nJOB ADVERTISEMENT:\n{job_ad}"),
])

def get_cover_letter_prompt() -> ChatPromptTemplate:
    system_text=_load("cover_letter.txt")
    return ChatPromptTemplate.from_messages([
        ("system",
        system_text),
        ("human",
         "CANDIDATE DETAILS:\n{candidate_details}\n\nJOB ADVERTISEMENT:\n{job_ad}",),
])

