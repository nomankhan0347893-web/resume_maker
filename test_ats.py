import requests, json
url = "http://127.0.0.1:8000/api/ats-score"
payload = {
    "resume_text": "Experienced software engineer with Python and AI expertise.",
    "job_ad": "We are looking for a software engineer skilled in Python, FastAPI, and AI.",
}
response = requests.post(url, json=payload)
print("Status:", response.status_code)
print("Response:", response.text)
