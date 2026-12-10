from fastapi import FastAPI

app = FastAPI(
    title="VoiceX API",
    description="Backend API for the VoiceX desktop automation system",
    version="0.1.0",
)


@app.get("/")
def home() -> dict[str, str]:
    return {
        "application": "VoiceX",
        "message": "Welcome to VoiceX!",
        "status": "running",
    }


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {
        "status": "healthy",
        "application": "VoiceX",
        "version": "0.1.0",
    }
