import requests, json, base64, os

url = "http://127.0.0.1:8000/api/export-pdf"
payload = {
    "resume_text": "# John Doe\n## Experience\n- Developed AI models",
    "cover_letter_text": "Dear Hiring Manager,\nI am excited...",
    "candidate_name": "John Doe"
}
response = requests.post(url, json=payload)
print("Status:", response.status_code)
if response.status_code == 200:
    data = response.json()
    resume_b64 = data.get("resume_pdf_base64")
    cover_b64 = data.get("cover_letter_pdf_base64")
    if resume_b64:
        with open("resume.pdf", "wb") as f:
            f.write(base64.b64decode(resume_b64))
        print("Saved resume.pdf")
    if cover_b64:
        with open("cover_letter.pdf", "wb") as f:
            f.write(base64.b64decode(cover_b64))
        print("Saved cover_letter.pdf")
else:
    print("Error response:", response.text)
