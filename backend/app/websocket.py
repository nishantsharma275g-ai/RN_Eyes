
import cv2  # type: ignore[import-not-found]
import numpy as np  # type: ignore[import-not-found]

from fastapi import WebSocket, WebSocketDisconnect  # type: ignore[import-not-found]
from .detector import detector


async def detection_stream(websocket: WebSocket):

    await websocket.accept()

    print("WebSocket client connected")

    try:
        while True:

            # Receive image bytes from frontend
            image_bytes = await websocket.receive_bytes()

            # Convert bytes into OpenCV image
            image_array = np.frombuffer(
                image_bytes,
                dtype=np.uint8
            )

            frame = cv2.imdecode(
                image_array,
                cv2.IMREAD_COLOR
            )

            if frame is None:
                continue

            # Run YOLO detection
            detections = detector.detect(frame)

            # Send detection results
            await websocket.send_json({
                "total_objects": len(detections),
                "detections": detections
            })

    except WebSocketDisconnect:
        print("WebSocket client disconnected")
