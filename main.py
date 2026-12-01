from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import generate, ats, pdf

app = FastAPI(title="Resume SaaS API", version="0.1.0")

# Allow frontend access (adjust origins in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(generate.router, prefix="/api")
app.include_router(ats.router, prefix="/api")
app.include_router(pdf.router, prefix="/api")
