
from ultralytics import YOLO  # type: ignore[import-not-found]


class ObjectDetector:
    def __init__(self):
        print("Loading RN_Eyes AI model...")
        self.model = YOLO("yolo26n.pt")

        print("RN_Eyes AI model loaded successfully!")

    def detect(self, image):
        results = self.model.track(
            image,
            persist=True,
            tracker="bytetrack.yaml",
            conf=0.4,
            verbose=False
        )

        result = results[0]

        detections = []

        for box in result.boxes:
            class_id = int(box.cls[0])
            confidence = float(box.conf[0])
            coordinates = box.xyxy[0].tolist()

            track_id = (
                int(box.id[0])
                if box.id is not None
                else None
            )

            detections.append({
                "class_id": class_id,
                "label": self.model.names[class_id],
                "confidence": round(confidence, 3),
                "track_id": track_id,
                "bbox": coordinates
            })

        return detections


detector = ObjectDetector()
