# VoiceX Desktop Frontend

React + TypeScript + Vite UI hosted inside a secure Electron desktop window.

## Requirements

- Node.js and npm
- Python backend environment configured from `../backend`

## Run locally

From this directory:

```powershell
npm install
npm run dev
```

The Electron window loads the Vite development server at `http://127.0.0.1:5173`.
The dashboard checks the local FastAPI health endpoint at `http://127.0.0.1:8000/api/health`.

Start the Python backend separately from `../backend`:

```powershell
python -m uvicorn main:app --reload
```

## Security notes

- Electron renderer has Node integration disabled.
- Context isolation and sandboxing are enabled.
- The preload exposes only minimal, non-privileged desktop metadata.
- Do not expose arbitrary shell or operating-system execution through the preload.
