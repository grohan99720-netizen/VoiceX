from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool

from engines.voice_engine import transcribe_audio

app = FastAPI(
    title="VoiceX API",
    description="Local backend API for the VoiceX desktop automation system",
    version="0.2.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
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
        "version": "0.2.0",
    }


@app.post("/api/voice/transcribe")
async def transcribe_voice(audio: UploadFile = File(...)) -> dict[str, str]:
    """Transcribe a short recording using the local Whisper model."""
    allowed_types = {
        "audio/webm",
        "audio/wav",
        "audio/x-wav",
        "audio/mpeg",
        "audio/mp4",
        "audio/m4a",
        "audio/x-m4a",
        "application/x-m4a",
        "audio/ogg",
        "application/octet-stream",
    }
    content_type = (audio.content_type or "").split(";")[0].strip().lower()
    if content_type not in allowed_types:
        raise HTTPException(status_code=415, detail="Unsupported audio format.")

    audio_bytes = await audio.read()
    if len(audio_bytes) > 10 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Recording must be 10 MB or smaller.")

    try:
        suffix = ".webm"
        if audio.filename:
            from pathlib import Path
            suffix = Path(audio.filename).suffix.lower() or ".webm"
        result = await run_in_threadpool(transcribe_audio, audio_bytes, suffix)
        return {"transcript": result["text"], "engine": "faster-whisper-tiny.en"}
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Local transcription failed. Check that the voice model is installed and available.",
        ) from error
