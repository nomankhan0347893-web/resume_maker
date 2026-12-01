"""
app.py - Resume and Cover Letter Maker (CareerBridge project, Devsil)

Layer 4 of the pipeline: THE UI.

This file does ONLY three things:
  1. Draw the Streamlit form and collect what the user typed.
  2. Ask utils.llm_provider for a connected model.
  3. Hand that model + the user's data to utils.chains.generate_documents()
     and display whatever comes back.

It never touches a prompt template, a .txt file, or the "|" pipe directly.
That all lives one layer down - which is the point: change a prompt's
wording, swap providers, or redesign the chain, and this file never needs
to change.

    WORKFLOW (matches the folder structure):

    app.py (UI)
       |
       v
    utils/llm_provider.py  --get_llm()-->  a connected model
       |
       v
    utils/chains.py --generate_documents()--> uses utils/prompts.py
       |                                         |
       |                                         v
       |                                 prompts/*.txt (the actual wording)
       v
    resume_text, cover_letter_text  -->  shown in Streamlit
"""

import streamlit as st
from dotenv import load_dotenv

from utils.llm_provider import get_llm
from utils.chains import generate_documents
from utils.pdf_export import resume_markdown_to_pdf_bytes, cover_letter_markdown_to_pdf_bytes

load_dotenv()  # reads a local .env file into environment variables (API keys)


# ---------------------------------------------------------------------------
# PAGE SETUP
# ---------------------------------------------------------------------------
st.set_page_config(page_title="Resume & Cover Letter Maker", layout="wide")
st.title("📄 Resume & Cover Letter Maker")
st.caption("CareerBridge internal tool - paste a job ad, get a matching resume + cover letter.")


# ---------------------------------------------------------------------------
# SIDEBAR - MODEL CONNECTION SETTINGS
# ---------------------------------------------------------------------------
with st.sidebar:
    st.header("Model settings")

    provider = st.selectbox(
        "LLM provider",
        ["gemini", "mistral", "ollama"],
        index=0,
        help="gemini = Google's hosted API (needs GOOGLE_API_KEY). "
             "mistral = Mistral AI's hosted API (needs MISTRAL_API_KEY). "
             "ollama = a model running free on your own computer.",
    )

    default_models = {
        "gemini": "gemini-3.1-flash-lite",
        "mistral": "mistral-large-latest",
        "ollama": "phi3:mini",
    }
    model_name = st.text_input("Model name", value=default_models[provider])

    temperature = st.slider(
        "Temperature (creativity)", 0.0, 1.0, 0.4, 0.1,
        help="Low (0.0-0.3) = safe/predictable, good for factual resume text. "
             "High (0.7-1.0) = more varied phrasing, riskier for accuracy.",
    )

    tone = st.selectbox("Tone", ["formal", "friendly"])


# ---------------------------------------------------------------------------
# MAIN FORM - USER'S DETAILS + JOB AD
# ---------------------------------------------------------------------------
col1, col2 = st.columns(2)

with col1:
    st.subheader("Your details")
    name = st.text_input("Full name")
    contact = st.text_input("Email / phone / location")
    education = st.text_area("Education", height=80)
    past_jobs = st.text_area("Past jobs / projects (one per line, with what you did)", height=150)
    skills = st.text_area("Skills (comma separated)", height=80)

with col2:
    st.subheader("Job advertisement")
    job_ad = st.text_area("Paste the full job ad text here", height=430)

generate = st.button("✨ Generate resume + cover letter", type="primary")
regenerate_diff_tone = st.button("🔁 Try again with the other tone")

if regenerate_diff_tone:
    tone = "friendly" if tone == "formal" else "formal"
    generate = True


# ---------------------------------------------------------------------------
# RUN THE PIPELINE WHEN THE USER CLICKS GENERATE
# ---------------------------------------------------------------------------
if generate:
    if not job_ad.strip() or not name.strip():
        st.warning("Please fill in at least your name and the job advertisement.")
    else:
        candidate_details = (
            f"Name: {name}\n"
            f"Contact: {contact}\n"
            f"Education: {education}\n"
            f"Past jobs/projects: {past_jobs}\n"
            f"Skills: {skills}"
        )

        with st.spinner(f"Asking {provider} ({model_name}) to write your documents..."):
            # Step 1: connect to the chosen model (utils/llm_provider.py)
            llm = get_llm(provider, model_name, temperature)

            # Step 2 + 3: build the prompts + chains and run them
            # (utils/chains.py, which itself uses utils/prompts.py)
            resume_text, cover_letter_text = generate_documents(
                llm, candidate_details, job_ad, tone
            )

        st.success("Done!")

        # Turn the LLM's Markdown output into styled PDF bytes (Layer:
        # utils/pdf_export.py) - the download buttons need bytes, not a
        # file path, so nothing gets saved to disk on the server side.
        resume_pdf = resume_markdown_to_pdf_bytes(resume_text)
        cover_letter_pdf = cover_letter_markdown_to_pdf_bytes(cover_letter_text, candidate_name=name)

        tab1, tab2 = st.tabs(["📄 Resume", "✉️ Cover letter"])

        with tab1:
            st.markdown(resume_text)
            col_a, col_b = st.columns(2)
            with col_a:
                st.download_button(
                    "⬇️ Download resume (PDF)", resume_pdf,
                    file_name="resume.pdf", mime="application/pdf",
                )
            with col_b:
                st.download_button(
                    "Download resume (.md)", resume_text, file_name="resume.md",
                )

        with tab2:
            st.markdown(cover_letter_text)
            col_c, col_d = st.columns(2)
            with col_c:
                st.download_button(
                    "⬇️ Download cover letter (PDF)", cover_letter_pdf,
                    file_name="cover_letter.pdf", mime="application/pdf",
                )
            with col_d:
                st.download_button(
                    "Download cover letter (.md)", cover_letter_text, file_name="cover_letter.md",
                )