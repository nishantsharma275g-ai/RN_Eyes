
import cv2  # pyright: ignore[reportMissingImports]
import time
from ultralytics import YOLO  # pyright: ignore[reportMissingImports]

# Load YOLO26 Nano model
model = YOLO("yolo26n.pt")

# Open laptop webcam
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("Error: Could not access webcam.")
    print("Check camera permissions in macOS Settings.")
    exit()

# Camera configuration
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)

print("EdgeMind AI camera started!")
print("Press Q to quit.")

previous_time = time.perf_counter()

try:
    while True:

        success, frame = cap.read()

        if not success:
            print("Unable to read camera frame.")
            break

        # Run object detection and tracking
        results = model.track(
            frame,
            persist=True,
            tracker="bytetrack.yaml",
            conf=0.4,
            verbose=False
        )

        result = results[0]

        # Draw bounding boxes and tracking IDs
        annotated_frame = result.plot()

        # Count detected objects
        total_objects = len(result.boxes)

        # Calculate FPS
        current_time = time.perf_counter()
        elapsed = current_time - previous_time
        fps = 1 / elapsed if elapsed > 0 else 0
        previous_time = current_time

        # Display information
        cv2.putText(
            annotated_frame,
            f"FPS: {fps:.1f}",
            (20, 40),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (0, 255, 0),
            2
        )

        cv2.putText(
            annotated_frame,
            f"Objects: {total_objects}",
            (20, 75),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (0, 255, 0),
            2
        )

        # Display live camera
        cv2.imshow("EdgeMind AI - Object Detection", annotated_frame)

        # Press Q to exit
        if cv2.waitKey(1) & 0xFF == ord("q"):
            break

except KeyboardInterrupt:
    print("\nCamera stopped.")

finally:
    cap.release()
    cv2.destroyAllWindows()
    print("EdgeMind camera closed.")
