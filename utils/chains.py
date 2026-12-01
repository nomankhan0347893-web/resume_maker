from langchain_core.output_parsers import StrOutputParser
from utils.prompts import get_resume_prompt,get_cover_letter_prompt

def build_resume_chain(llm):
    resume_prompt=get_resume_prompt()
    return resume_prompt | llm | StrOutputParser()

def build_cover_letter_chain(llm):
    cover_letter_prompt=get_cover_letter_prompt()
    return cover_letter_prompt | llm | StrOutputParser()

def generate_documents(llm,candidate_detail:str,job_ad:str,tone:str):
    resume_chain=build_resume_chain(llm)
    cover_letter_chain=build_cover_letter_chain(llm)
    input={"candidate_details":candidate_detail,"job_ad":job_ad,"tone":tone}
    resume_text=resume_chain.invoke(input)
    cover_letter_text=cover_letter_chain.invoke(input)
    return resume_text,cover_letter_text