try:
    from ultralytics import YOLO  # type: ignore[import-not-found]
except ImportError as exc:
    raise ImportError(
        "The 'ultralytics' package is required. Install it with: pip install ultralytics"
    ) from exc

# Load pretrained YOLO26 Nano model
model = YOLO("yolo26n.pt")

# Run detection on a sample image
results = model.predict(
    source="https://ultralytics.com/images/bus.jpg",
    conf=0.4,
    save=True
)

# Display detected objects
for result in results:
    for box in result.boxes:
        class_id = int(box.cls[0])
        confidence = float(box.conf[0])

        object_name = model.names[class_id]

        print(
            f"Object: {object_name} | "
            f"Confidence: {confidence:.2%}"
        )

print("\nDetection completed!")