import requests, json
url = "http://127.0.0.1:8000/api/generate-resume"
payload = {
    "candidate_details": "John Doe, software engineer",
    "job_ad": "Software Engineer at Acme Corp",
    "tone": "professional"
}
response = requests.post(url, json=payload)
print("Status:", response.status_code)
print("Response:", response.text)
