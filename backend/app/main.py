
from fastapi import FastAPI, WebSocket  # type: ignore[import-not-found]
from fastapi.middleware.cors import CORSMiddleware  # type: ignore[import-not-found]

from .websocket import detection_stream

app = FastAPI(
    title="RN_Eyes",
    description="Real-time AI Object Detection and Tracking API",
    version="1.0.0"
)

# Allow React frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to EdgeMind AI",
        "status": "running"
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "application": "EdgeMind AI"
    }


@app.websocket("/ws/detect")
async def websocket_endpoint(websocket: WebSocket):
    await detection_stream(websocket)
