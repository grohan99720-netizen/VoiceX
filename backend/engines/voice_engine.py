from functools import lru_cache
from pathlib import Path
import tempfile

from faster_whisper import WhisperModel


@lru_cache(maxsize=1)
def get_model() -> WhisperModel:
    """Load the small English model only when the first transcription is requested."""
    return WhisperModel("tiny.en", device="cpu", compute_type="int8")


def transcribe_audio(audio_bytes: bytes, suffix: str = ".webm") -> dict[str, str]:
    """Transcribe an uploaded audio recording locally on the computer."""
    if not audio_bytes:
        raise ValueError("The audio recording is empty.")

    safe_suffix = suffix if suffix in {".webm", ".wav", ".mp3", ".m4a", ".ogg"} else ".webm"
    temp_path: str | None = None

    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=safe_suffix) as audio_file:
            audio_file.write(audio_bytes)
            temp_path = audio_file.name

        segments, _info = get_model().transcribe(
            temp_path,
            beam_size=1,
            vad_filter=True,
        )
        transcript = " ".join(segment.text.strip() for segment in segments).strip()
        return {"text": transcript}
    finally:
        if temp_path:
            Path(temp_path).unlink(missing_ok=True)
