from fastapi import FastAPI
from src.api.v1_router import router as v1_router
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="Deep AI Researcher")

@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "ok"}

app.include_router(v1_router, prefix="/api/v1")
