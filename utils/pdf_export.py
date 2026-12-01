"""
utils/pdf_export.py

TURN THE GENERATED TEXT INTO A STYLED, DOWNLOADABLE PDF.

The LLM writes the resume and cover letter as Markdown (## headings,
**bold**, - bullets) because that's an easy, consistent shape to ask a
model for - see the OUTPUT FORMAT section of prompts/resume_prompt.txt.
This file is the ONE place that understands that shape and turns it into
an actual formatted PDF: a centered name at the top, colored section
headings, bullet lists, proper margins.

Nothing above this file (app.py, chains.py, prompts.py) needs to know how
PDF layout works - app.py just calls one of the two functions below and
gets back raw PDF bytes it can hand to st.download_button.
"""

import re
from io import BytesIO

from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem, HRFlowable,
)

# One accent color used everywhere, so the resume and cover letter match.
ACCENT_COLOR = colors.HexColor("#1F4E79")  # professional navy blue


def _bold_md_to_html(text: str) -> str:
    """Turn **bold** Markdown into <b>bold</b> - the tag reportlab's
    Paragraph understands. Paragraph only supports a small set of HTML-like
    tags (<b>, <i>, <br/>, etc.), not real Markdown, so this one regex is
    the whole "translation layer" between what the LLM writes and what
    reportlab can render."""
    return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)


def _build_styles():
    """One shared set of paragraph styles for both documents, so the resume
    and cover letter look like they belong to the same person/brand."""
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(
        name="NameHeader", fontSize=22, leading=26, alignment=TA_CENTER,
        textColor=ACCENT_COLOR, spaceAfter=4, fontName="Helvetica-Bold",
    ))
    styles.add(ParagraphStyle(
        name="ContactLine", fontSize=10, leading=14, alignment=TA_CENTER,
        textColor=colors.HexColor("#444444"), spaceAfter=14,
    ))
    styles.add(ParagraphStyle(
        name="SectionHeading", fontSize=13, leading=16, spaceBefore=14,
        spaceAfter=6, textColor=ACCENT_COLOR, fontName="Helvetica-Bold",
    ))
    styles.add(ParagraphStyle(
        name="JobTitle", fontSize=11, leading=14, spaceBefore=8, spaceAfter=2,
        fontName="Helvetica-Bold",
    ))
    styles.add(ParagraphStyle(
        name="Body", fontSize=10.5, leading=15, spaceAfter=4,
    ))
    return styles


def resume_markdown_to_pdf_bytes(markdown_text: str) -> bytes:
    """
    Parses the resume Markdown our prompt asks the model to produce:

        ## Candidate Name
        **Contact:** email | phone | location

        ### Summary
        ...
        ### Skills
        - skill one
        - skill two
        ### Experience
        **Job Title, Company**
        - achievement bullet
        ### Education
        - degree, school, year

    ...and renders it as a styled, single-column PDF. Returns raw PDF
    bytes, ready to pass straight into st.download_button.
    """
    styles = _build_styles()
    lines = markdown_text.splitlines()
    story = []
    i = 0

    # --- Name (the "## " line) -------------------------------------------
    while i < len(lines) and not lines[i].strip().startswith("## "):
        i += 1
    if i < len(lines):
        name = lines[i].strip()[3:].strip()
        story.append(Paragraph(name, styles["NameHeader"]))
        i += 1

    # --- Contact line ------------------------------------------------------
    while i < len(lines) and not lines[i].strip():
        i += 1
    if i < len(lines) and "contact" in lines[i].lower():
        contact_line = re.sub(r"\*\*Contact:\*\*\s*", "", lines[i].strip(), flags=re.I)
        story.append(Paragraph(contact_line, styles["ContactLine"]))
        i += 1

    story.append(HRFlowable(width="100%", color=ACCENT_COLOR, thickness=1, spaceAfter=6))

    # --- Everything else, section by section --------------------------------
    current_bullets = []

    def flush_bullets():
        nonlocal current_bullets
        if current_bullets:
            story.append(ListFlowable(
                [ListItem(Paragraph(_bold_md_to_html(b), styles["Body"])) for b in current_bullets],
                bulletType="bullet", leftIndent=16, spaceAfter=6,
            ))
            current_bullets = []

    while i < len(lines):
        line = lines[i].strip()
        i += 1
        if not line:
            continue

        if line.startswith("### "):
            flush_bullets()
            story.append(Paragraph(line[4:].strip(), styles["SectionHeading"]))
        elif line.startswith("- "):
            current_bullets.append(line[2:].strip())
        elif line.startswith("**") and line.endswith("**") and line.count("**") == 2:
            # a bolded job-title line, e.g. **Data Scientist, Acme Co**
            flush_bullets()
            story.append(Paragraph(line.strip("*"), styles["JobTitle"]))
        else:
            flush_bullets()
            story.append(Paragraph(_bold_md_to_html(line), styles["Body"]))

    flush_bullets()

    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer, pagesize=letter,
        topMargin=0.6 * inch, bottomMargin=0.6 * inch,
        leftMargin=0.7 * inch, rightMargin=0.7 * inch,
    )
    doc.build(story)
    return buffer.getvalue()


def cover_letter_markdown_to_pdf_bytes(markdown_text: str, candidate_name: str = "") -> bytes:
    """
    Renders the cover letter as a clean, letter-style PDF: an optional
    centered name header (matching the resume's style), then the letter
    body as normal paragraphs - blank lines in the Markdown become
    paragraph breaks.
    """
    styles = _build_styles()
    story = []

    if candidate_name:
        story.append(Paragraph(candidate_name, styles["NameHeader"]))
        story.append(HRFlowable(width="100%", color=ACCENT_COLOR, thickness=1, spaceAfter=14))

    for para in markdown_text.split("\n\n"):
        para = para.strip()
        if para:
            html_para = _bold_md_to_html(para).replace("\n", "<br/>")
            story.append(Paragraph(html_para, styles["Body"]))
            story.append(Spacer(1, 8))

    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer, pagesize=letter,
        topMargin=0.8 * inch, bottomMargin=0.8 * inch,
        leftMargin=1 * inch, rightMargin=1 * inch,
    )
    doc.build(story)
    return buffer.getvalue()