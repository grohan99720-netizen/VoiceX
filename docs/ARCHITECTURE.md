# VoiceX Architecture (Initial Plan)

## High-level design

```text
React UI (Electron renderer)
        |
        | secure, narrow preload bridge
        v
Electron main process
        |
        | authenticated local IPC / WebSocket
        v
Python FastAPI service
        |
        +-- Voice engine
        +-- Command validation and routing
        +-- Mouse / keyboard automation
        +-- Application manager
        +-- Hand tracking engine
        +-- Eye tracking engine
        +-- Optional local AI engine
        +-- SQLite persistence
```

## Process boundaries

- The Electron renderer must not receive unrestricted Node.js access.
- Expose only the small set of operations needed through a secure preload bridge.
- The Python service validates every requested action against explicit command schemas and allowlists.
- An optional language model may classify or interpret a request, but it must never directly run shell commands or arbitrary scripts.
- Keep local service access restricted to the local machine and use an appropriate per-session authentication mechanism.

## Input-mode coordination

Voice is the primary command channel. Eye and hand pointer modes should be mutually exclusive initially so two trackers cannot compete to move the cursor. The user must be able to stop all automation immediately.

## Resource strategy

- CPU-first operation on the target laptop.
- Load optional models only when their feature is enabled or needed.
- Avoid simultaneous heavy speech, LLM and vision workloads.
- Benchmark model latency, memory use and recognition quality before fixing model sizes.
- Keep downloaded model files outside Git.

## Privacy boundaries

- Camera and microphone access must be indicated in the UI.
- Do not persist raw audio or camera frames by default.
- Browser-page summarization must be user-triggered and scoped to the active page content provided by an explicit extension/share flow.
- Never collect passwords, form values or unrelated tabs.

## Implementation status

This document describes the intended architecture. It is not evidence that these components are already implemented.
